from app.llm import ask_llm
from app.prompt import SYSTEM_PROMPT

def get_assistant_response(user_messages: list[dict]) -> str:
    """
    Constructs the final message list with the system prompt and asks the LLM.
    Formats attachments into textual context for the model.
    """
    formatted_messages = []
    for msg in user_messages:
        role = msg.get("role", "user")
        content = msg.get("content", "")
        attachments = msg.get("attachments")
        
        if attachments:
            attachment_notes = []
            for att in attachments:
                name = att.get("name", "file")
                att_type = att.get("type", "attachment")
                attachment_notes.append(f"[{att_type.upper()} ATTACHED: {name}]")
            content = "\n".join(attachment_notes) + "\n\n" + content
            
        formatted_messages.append({"role": role, "content": content})

    messages = [{"role": "system", "content": SYSTEM_PROMPT}] + formatted_messages
    return ask_llm(messages)

