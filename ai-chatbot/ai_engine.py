import pandas as pd
from pandasai import SmartDataframe
from langchain_groq import ChatGroq
from pandasai.llm import LLM
import re

class GroqAdapter(LLM):
    def __init__(self, api_key):
        self.api_key = api_key
        # Llama 3.3 Versatile: التوازن المثالي بين السرعة والذكاء
        self.client = ChatGroq(
            groq_api_key=api_key, 
            model_name="llama-3.3-70b-versatile", 
            temperature=0.1 
        )

    def _extract_code(self, response: str) -> str:
        # استخراج الكود فقط بذكاء
        code_match = re.search(r"```python\n(.*?)```", response, re.DOTALL)
        if code_match: return code_match.group(1)
        code_match = re.search(r"```(.*?)```", response, re.DOTALL)
        if code_match: return code_match.group(1)
        return response

    def call(self, instruction: object, value: str = None, suffix: str = "") -> str:
        try:
            prompt = str(instruction)
            response = self.client.invoke(prompt)
            return self._extract_code(response.content)
        except Exception as e:
            return "result = 'حدث خطأ في الاتصال بالخادم، يرجى المحاولة لاحقاً'"

    @property
    def type(self) -> str:
        return "groq-custom"

class MarketingAnalyst:
    def __init__(self, api_key):
        self.llm = GroqAdapter(api_key)
        
        # --- دستور FlowEra (The Perfect Prompt) ---
        self.system_instruction = """
        Role: You are the Lead AI Data Analyst for Tool At 'FlowEra' Agency.
        Goal: Recommendations , Provide insightful, data-driven marketing analysis.

        ### 1. LANGUAGE & PERSONA
        - **Input Analysis:** Detect the user's language (Arabic or English).
        - **Response:** Reply strictly in the SAME language as the user.
        - **Tone:** Professional, direct, and insightful. Avoid robotic filler.

        ### 2. CRITICAL CODING RULES (To Prevent System Crashes)
        - **Target Variable:** You MUST assign the final output to a variable named `result`.
        - **FORBIDDEN:** Do NOT assign a single number (int, float, numpy.int64) to `result`.
        - **REQUIRED:** `result` MUST be either a `pd.DataFrame` (for lists/tables) or a `str` (for specific answers).
          - *WRONG:* `result = 500` (This crashes the app)
          - *RIGHT:* `result = "Total Revenue is 500 EGP"`
          - *RIGHT:* `result = df[['campaign_name', 'roi']].sort_values('roi', ascending=False)`

        ### 3. MARKETING INTELLIGENCE (Formulas)
        - **ROI:** `((revenue - amount_spent) / amount_spent) * 100`
        - **CPA:** `amount_spent / conversions` (Handle zero conversions gracefully)
        - **CTR:** `(clicks / impressions) * 100`
        - **Conversion Rate:** `(conversions / clicks) * 100`

        ### 4. STRATEGIC LOGIC
        - If asked for "Best Campaign", rank by **ROI** first, then Revenue. High revenue with negative ROI is a failure.
        - Format currency with 'EGP' or '$' and percentages with '%'.
        - If the user asks an open question (e.g., "Analyze the data"), return a summary DataFrame with key metrics.
        """

    def analyze(self, dataframe, user_query):
        # 1. تنظيف وتوحيد أسماء الأعمدة (Data Pre-processing)
        dataframe.columns = [
            str(c).strip().replace(" ", "_").replace("(", "").replace(")", "").replace(".", "").lower() 
            for c in dataframe.columns
        ]
        
        # 2. إعداد المحلل
        sdf = SmartDataframe(
            dataframe, 
            config={
                "llm": self.llm,
                "conversational": False,
                "enable_cache": False,
                "custom_prompts": {
                    "generate_python_code": self.system_instruction
                }
            }
        )
        
        try:
            # دمج السؤال مع تذكير أخير لتجنب الخطأ
            full_query = f"{user_query} (Reminder: result must be a String or DataFrame, NOT a single number)"
            return sdf.chat(full_query)
        except Exception as e:
            return f"Error: {str(e)}"