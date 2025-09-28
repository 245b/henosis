import { Container } from "@/components/layout/container";
import { Prose } from "@/components/layout/prose";

export const metadata = {
  title: "Privacy",
};

export default function PrivacyPage() {
  return (
    <Container className="pt-16">
      <Prose>
        <h1>Privacy policy</h1>
        <p>Effective date: September 1, 2024</p>
        <p>
          Agen operates entirely on the customer&apos;s machine. No telemetry, analytics,
          or usage metrics are transmitted to Henosis. Network communication occurs only
          when an MCP server explicitly targets an external endpoint.
        </p>
        <h2>Data processing</h2>
        <p>
          Project data resides under %USERPROFILE%\Desktop\AgenWS\. Agent.exe accesses
          files solely within this directory tree. Henosis never receives these files
          unless you manually share them.
        </p>
        <h2>Retention</h2>
        <p>
          Memory artifacts stay local. Clearing them requires running{" "}
          <code>Agent memory purge</code>. No backups are taken by Henosis.
        </p>
        <h2>Contact</h2>
        <p>Email privacy@henosis.example.com for privacy questions.</p>
      </Prose>
    </Container>
  );
}
