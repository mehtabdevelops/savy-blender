from llm import get_response

result = get_response("test_user", "Create a simple red cube in Blender")
print("Success:", result["success"])
print("Has code:", result["has_code"])
print("\nResponse:\n", result["response"])
if result["has_code"]:
    print("\nExtracted code:\n", result["code"])

