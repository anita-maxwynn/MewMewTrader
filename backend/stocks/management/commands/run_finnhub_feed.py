import os, json, websocket, django
from django.core.management.base import BaseCommand
from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "livefeed.settings")
django.setup()

SYMBOLS = ["AAPL", "AMZN", "BINANCE:BTCUSDT", "IC MARKETS:1"]

class Command(BaseCommand):
    help = "Run Finnhub WebSocket and broadcast to clients"

    def handle(self, *args, **options):
        channel_layer = get_channel_layer()
        token = os.environ.get("FINNHUB_API_KEY", "d2l48npr01qqq9qtd5r0d2l48npr01qqq9qtd5rg")

        if not token or token == "YOUR_KEY_HERE":
            print("❌ ERROR: Finnhub API key not set.")
            return

        def on_message(ws, message):
            print("📩 Raw message from Finnhub:", message)  # DEBUG
            data = json.loads(message)
            async_to_sync(channel_layer.group_send)(
                "stocks_broadcast",
                {"type": "stock_tick", "message": data}
            )

        def on_error(ws, error):
            print("❌ WebSocket error:", error)

        def on_close(ws, close_status_code, close_msg):
            print("⚠️ WebSocket closed:", close_status_code, close_msg)

        def on_open(ws):
            print("✅ Connected to Finnhub, subscribing...")
            for s in SYMBOLS:
                print("➡️ Subscribing to:", s)
                ws.send(json.dumps({"type": "subscribe", "symbol": s}))

        ws = websocket.WebSocketApp(
            f"wss://ws.finnhub.io?token={token}",
            on_message=on_message,
            on_error=on_error,
            on_close=on_close,
            on_open=on_open
        )
        ws.run_forever()
