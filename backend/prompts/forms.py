from django import forms

from .models import Prompt


class PromptForm(forms.ModelForm):
    class Meta:
        model = Prompt
        fields = ["title", "content", "complexity"]

    def clean_title(self):
        title = (self.cleaned_data.get("title") or "").strip()
        if len(title) < 3:
            raise forms.ValidationError("Title must be at least 3 characters long.")
        return title

    def clean_content(self):
        content = (self.cleaned_data.get("content") or "").strip()
        if len(content) < 20:
            raise forms.ValidationError("Content must be at least 20 characters long.")
        return content

    def clean_complexity(self):
        complexity = self.cleaned_data.get("complexity")
        if complexity is None or complexity < 1 or complexity > 10:
            raise forms.ValidationError("Complexity must be between 1 and 10.")
        return complexity
