import { Container } from "@/components/layout/container";
import { Prose } from "@/components/layout/prose";

export const metadata = {
  title: "Terms",
};

export default function TermsPage() {
  return (
    <Container className="pt-16">
      <Prose>
        <h1>Terms of service</h1>
        <p>Effective date: September 1, 2024</p>
        <h2>License</h2>
        <p>
          Henosis licenses Agent.exe for evaluation during the public preview. The binary
          may be used within your organization but must not be redistributed.
        </p>
        <h2>Acceptable use</h2>
        <p>
          Do not employ Agen to violate host policies or legal obligations. MCP servers
          executed by Agen remain your responsibility.
        </p>
        <h2>Warranty</h2>
        <p>
          The software is provided “as is”. Henosis disclaims implied warranties of
          merchantability, fitness for a particular purpose, and non-infringement.
        </p>
        <h2>Contact</h2>
        <p>Email legal@henosis.example.com for contractual matters.</p>
      </Prose>
    </Container>
  );
}
