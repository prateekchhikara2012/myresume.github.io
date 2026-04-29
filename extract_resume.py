import sys
from pypdf import PdfReader

def pdf_to_text(path):
    try:
        reader = PdfReader(path)
        text = ""
        for page in reader.pages:
            text += page.extract_text() + "\n"
        return text
    except Exception as e:
        return f"Error: {str(e)}"

if __name__ == "__main__":
    path = "/Users/prateekchhikara/resume/Resume.pdf"
    text = pdf_to_text(path)
    print(text)
