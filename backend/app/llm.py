import logging
from openai import OpenAI, APIConnectionError, APITimeoutError
from app.config import LM_STUDIO_URL, API_KEY, MODEL

logger = logging.getLogger(__name__)

def get_client():
    try:
        return OpenAI(
            base_url=LM_STUDIO_URL,
            api_key=API_KEY,
            timeout=120.0,
            max_retries=1
        )
    except Exception as e:
        logger.error(f"Failed to initialize OpenAI client: {e}")
        return None

def resolve_model_name(client) -> str:
    """
    Ensures we use the active chat model in LM Studio
    if the configured MODEL is not available.
    """
    try:
        models_list = client.models.list()
        available_ids = [m.id for m in models_list.data]
        if MODEL in available_ids:
            return MODEL
        # Prefer a non-embedding chat model if available
        chat_models = [mid for mid in available_ids if "embed" not in mid.lower()]
        if chat_models:
            return chat_models[0]
        if available_ids:
            return available_ids[0]
    except Exception as e:
        logger.warning(f"Could not query models list from LM Studio: {e}")
    return MODEL

def ask_llm(messages: list[dict]) -> str:
    """
    Sends a list of messages to the LLM in LM Studio and returns the response.
    Handles thinking models (reasoning_content), empty responses, and timeouts.
    """
    client = get_client()
    if not client:
        return "Error: LLM client is not initialized."
        
    try:
        active_model = resolve_model_name(client)
        response = client.chat.completions.create(
            model=active_model,
            messages=messages,
            temperature=0.7
        )
        
        if not response.choices:
            return "I received your question, but no response was generated. Please try again."

        choice_msg = response.choices[0].message
        content = choice_msg.content or ""

        # Handle thinking/reasoning models (e.g. Qwen thinking, DeepSeek R1) where content might be empty
        if not content.strip():
            reasoning = getattr(choice_msg, "reasoning_content", None)
            if not reasoning and hasattr(choice_msg, "model_extra") and choice_msg.model_extra:
                reasoning = choice_msg.model_extra.get("reasoning_content")
            if reasoning:
                content = str(reasoning).strip()

        if not content.strip():
            content = "Hello! I received your query, but could not produce a visible response. Please try rephrasing or sending again."

        return content
    except (APIConnectionError, APITimeoutError) as e:
        logger.warning(f"LM Studio not reachable at {LM_STUDIO_URL}: {e}")
        user_prompt = messages[-1]["content"] if messages else ""
        return (
            f"I am SAGE, your AI Teaching Assistant (FastAPI backend connected).\n\n"
            f"To enable live local AI responses, ensure **LM Studio** Local Server is running at `{LM_STUDIO_URL}` with your model loaded on port 1234!\n\n"
            f"*(Received prompt: \"{user_prompt}\")*"
        )
    except Exception as e:
        logger.error(f"LLM generation failed: {e}")
        return f"Error: Could not process request ({str(e)})"


