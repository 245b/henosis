export const isAnalyticsEnabled = () => process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true";

export function AnalyticsStub() {
  if (!isAnalyticsEnabled()) return null;
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `window.__analyticsQueue = window.__analyticsQueue || [];`,
      }}
    />
  );
}
