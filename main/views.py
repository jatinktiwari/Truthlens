from django.shortcuts import render
from django.conf import settings

from .fake_news_checker import analyze_news


def index(request):

    context = {
        "news": "",
        "result": None,
        "error": None,
        "trending_news": []
    }

    if request.method == "POST":

        news = request.POST.get("news", "").strip()

        context["news"] = news

        try:
            context["result"] = analyze_news(news)

        except ValueError as e:
            context["error"] = str(e)

        except Exception as e:

            print("Error:", str(e))

            context["error"] = (
                "AI analysis failed. Please try again."
            )

    return render(request,"index.html",context)
