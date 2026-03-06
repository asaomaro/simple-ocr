import base64

from langchain_openai import ChatOpenAI
from langchain_core.messages import HumanMessage

from config import settings


def extract_text_from_image(image_bytes: bytes, mime_type: str) -> str:
    llm = ChatOpenAI(
        model=settings.openai_model_name,
        api_key=settings.openai_api_key,
    )

    b64_image = base64.b64encode(image_bytes).decode("utf-8")
    data_uri = f"data:{mime_type};base64,{b64_image}"

    message = HumanMessage(
        content=[
            {
                "type": "text",
                "text": (
                    "この画像に含まれるテキストをすべて正確に抽出してください。"
                    "レイアウトや改行をできるだけ保持してください。"
                    "テキストが見つからない場合は「テキストが見つかりませんでした」と回答してください。"
                ),
            },
            {
                "type": "image_url",
                "image_url": {"url": data_uri},
            },
        ]
    )

    response = llm.invoke([message])
    return response.content
