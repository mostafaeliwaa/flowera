# 1. Base Image
FROM python:3.10-slim

WORKDIR /app

# 2. System Dependencies
RUN apt-get update && apt-get install -y \
    build-essential \
    git \
    && rm -rf /var/lib/apt/lists/*

# 3. Upgrade pip (الخطوة السحرية للسرعة)
# تحديث pip بيخليه يشوف النسخ الجاهزة وميبنيش من الصفر
RUN pip install --upgrade pip

# 4. Copy Requirements
COPY requirements.txt .

# 5. Install Python Libraries
# --prefer-binary: بيجبره ياخد الجاهز
# --no-cache-dir: عشان يوفر مساحة
RUN pip install --prefer-binary --no-cache-dir -r requirements.txt

# 6. Copy Code
COPY . .

# 7. Run
EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]