# consumers.py
import json
from channels.generic.websocket import AsyncWebsocketConsumer
import logging

logger = logging.getLogger(__name__)

class StockConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.group_name = "stocks_broadcast"
        await self.channel_layer.group_add(self.group_name, self.channel_name)
        await self.accept()
        print("✅ WebSocket client connected!")

    async def disconnect(self, code):
        await self.channel_layer.group_discard(self.group_name, self.channel_name)
        print(f"❌ WebSocket client disconnected with code {code}")

    async def stock_tick(self, event):
        raw = event["message"]
        
        # Check for stock symbols specifically
        if raw.get("data"):
            symbols = set(item["s"] for item in raw.get("data", []))
            if any(symbol in ["AAPL", "AMZN"] for symbol in symbols):
                print(f"📈 Received stock data for: {symbols}")
        
        # Extract only the fields React cares about
        normalized = {
            "data": [
                {"s": d["s"], "p": d["p"], "t": d["t"]}
                for d in raw.get("data", [])
            ]
        }

        await self.send(text_data=json.dumps(normalized))
