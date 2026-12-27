# Localization

The supported language values are `en` and `my`. Interface strings are centralized in `src/data/translations.ts`; wedding-owned copy is localized in `src/data/wedding.json`. `InvitationProvider` persists language in `everafter-language` and updates the document `lang` attribute. Missing interface keys should fall back to English.
