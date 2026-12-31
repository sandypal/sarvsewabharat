import LanguagePage, { languageMetadata } from "@/components/site/LanguagePage";

export const metadata = languageMetadata("hi");

export default function HindiPage() {
  return <LanguagePage code="hi" />;
}
