import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <PageHero
      eyebrow="404 — Off the chart"
      title="This page is in uncharted waters."
      lede="The page you're looking for has been moved, retired, or never existed. Let's get you back on course."
    >
      <ButtonLink href="/">Back to home</ButtonLink>
      <ButtonLink href="/jobs" variant="onDark">
        Browse open positions
      </ButtonLink>
    </PageHero>
  );
}
