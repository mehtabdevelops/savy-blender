bl_info = {
    "name": "Savy AI Assistant",
    "author": "Savy",
    "version": (1, 0),
    "blender": (3, 0, 0),
    "location": "View3D > Sidebar > Savy",
    "description": "AI-powered Blender assistant",
    "category": "3D View",
}

import bpy
import threading
import json
import urllib.request
import urllib.error

SAVY_SERVER = "http://localhost:8000"
# Must match ADDON_API_KEY in backend/.env exactly
SAVY_ADDON_KEY = "savy_addon_change_this_to_a_long_random_string"


class SavyProperties(bpy.types.PropertyGroup):
    user_id: bpy.props.StringProperty(name="User ID", default="blender_user_1")
    message: bpy.props.StringProperty(name="Message", default="")
    status: bpy.props.StringProperty(name="Status", default="Ready")
    response: bpy.props.StringProperty(name="Response", default="")
    execute_in_blender: bpy.props.BoolProperty(name="Execute in Blender", default=True)


class SAVY_OT_SendMessage(bpy.types.Operator):
    bl_idname = "savy.send_message"
    bl_label = "Ask Savy"

    def execute(self, context):
        props = context.scene.savy_props
        if not props.message:
            self.report({'WARNING'}, "Please enter a message")
            return {'CANCELLED'}

        props.status = "Thinking..."

        def send_request():
            try:
                data = json.dumps({
                    "user_id": props.user_id,
                    "message": props.message,
                    "execute_in_blender": props.execute_in_blender
                }).encode('utf-8')

                req = urllib.request.Request(
                    f"{SAVY_SERVER}/chat-addon",
                    data=data,
                    headers={
                        "Content-Type": "application/json",
                        "X-API-Key": SAVY_ADDON_KEY,
                    },
                    method="POST"
                )

                with urllib.request.urlopen(req, timeout=60) as response:
                    result = json.loads(response.read().decode('utf-8'))

                bpy.app.timers.register(
                    lambda: handle_response(result, props),
                    first_interval=0.1
                )
            except Exception as e:
                def set_error():
                    props.status = f"Error: {str(e)}"
                    return None
                bpy.app.timers.register(set_error, first_interval=0.1)

        thread = threading.Thread(target=send_request, daemon=True)
        thread.start()
        return {'FINISHED'}


def handle_response(result: dict, props) -> None:
    if result.get("success"):
        props.status = "Done"
        props.response = result.get("response", "")[:200]

        if result.get("has_code") and props.execute_in_blender:
            code = result.get("code", "")
            try:
                exec(compile(code, "<savy>", "exec"), {"bpy": bpy})
                props.status = "Code executed successfully"
                print("Savy: Code executed in Blender")
            except Exception as e:
                props.status = f"Code error: {str(e)}"
                print(f"Savy code error: {e}")
    else:
        props.status = "Failed — check server"
    return None


class SAVY_OT_ClearChat(bpy.types.Operator):
    bl_idname = "savy.clear_chat"
    bl_label = "Clear Chat"

    def execute(self, context):
        props = context.scene.savy_props
        data = json.dumps({"user_id": props.user_id}).encode('utf-8')
        req = urllib.request.Request(
            f"{SAVY_SERVER}/clear-addon",
            data=data,
            headers={
                "Content-Type": "application/json",
                "X-API-Key": SAVY_ADDON_KEY,
            },
            method="POST"
        )
        try:
            urllib.request.urlopen(req, timeout=10)
            props.status = "Chat cleared"
            props.response = ""
        except Exception as e:
            props.status = f"Error: {str(e)}"
        return {'FINISHED'}


class SAVY_PT_Panel(bpy.types.Panel):
    bl_label = "Savy AI"
    bl_idname = "SAVY_PT_panel"
    bl_space_type = 'VIEW_3D'
    bl_region_type = 'UI'
    bl_category = 'Savy'

    def draw(self, context):
        layout = self.layout
        props = context.scene.savy_props
        layout.label(text="Savy AI Assistant", icon="LIGHT")
        layout.separator()
        layout.prop(props, "message", text="Ask")
        layout.prop(props, "execute_in_blender")
        layout.operator("savy.send_message", icon="PLAY")
        layout.operator("savy.clear_chat", icon="TRASH")
        layout.separator()
        layout.label(text=f"Status: {props.status}")
        if props.response:
            layout.separator()
            layout.label(text="Response:")
            words = props.response.split()
            line = ""
            for word in words:
                if len(line + word) > 40:
                    layout.label(text=line)
                    line = word + " "
                else:
                    line += word + " "
            if line:
                layout.label(text=line)


classes = [SavyProperties, SAVY_OT_SendMessage, SAVY_OT_ClearChat, SAVY_PT_Panel]


def register():
    for cls in classes:
        bpy.utils.register_class(cls)
    bpy.types.Scene.savy_props = bpy.props.PointerProperty(type=SavyProperties)


def unregister():
    for cls in reversed(classes):
        bpy.utils.unregister_class(cls)
    del bpy.types.Scene.savy_props


if __name__ == "__main__":
    register()