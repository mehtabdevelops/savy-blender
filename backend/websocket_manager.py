from fastapi import WebSocket
from typing import Dict

class WebSocketManager:
    def __init__(self):
        # Store active Blender connections per user
        self.blender_connections: Dict[str, WebSocket] = {}
        # Store active browser connections per user  
        self.browser_connections: Dict[str, WebSocket] = {}

    async def connect_blender(self, user_id: str, websocket: WebSocket):
        await websocket.accept()
        self.blender_connections[user_id] = websocket
        print(f"Blender connected: {user_id}")

    async def connect_browser(self, user_id: str, websocket: WebSocket):
        await websocket.accept()
        self.browser_connections[user_id] = websocket
        print(f"Browser connected: {user_id}")

    def disconnect_blender(self, user_id: str):
        if user_id in self.blender_connections:
            del self.blender_connections[user_id]
            print(f"Blender disconnected: {user_id}")

    def disconnect_browser(self, user_id: str):
        if user_id in self.browser_connections:
            del self.browser_connections[user_id]

    async def send_code_to_blender(self, user_id: str, code: str) -> bool:
        """Send generated Python code to Blender for execution."""
        if user_id not in self.blender_connections:
            return False
        try:
            await self.blender_connections[user_id].send_json({
                "type": "execute_code",
                "code": code
            })
            return True
        except Exception as e:
            print(f"Error sending to Blender: {e}")
            self.disconnect_blender(user_id)
            return False

    async def send_to_browser(self, user_id: str, data: dict):
        """Send response back to browser."""
        if user_id not in self.browser_connections:
            return
        try:
            await self.browser_connections[user_id].send_json(data)
        except Exception as e:
            print(f"Error sending to browser: {e}")
            self.disconnect_browser(user_id)

    def is_blender_connected(self, user_id: str) -> bool:
        return user_id in self.blender_connections