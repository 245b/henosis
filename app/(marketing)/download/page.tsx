import { Metadata } from "next";
import { Container } from "@/components/container";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const checksums = [{ platform: "Windows x64", file: "Agent.exe", sha256: "<pending>" }];

export const metadata: Metadata = {
  title: "Download",
  description: "Install Agent.exe with checksum validation.",
};

export default function DownloadPage() {
  return (
    <div className="py-16">
      <Container className="space-y-8">
        <div>
          <h1 className="text-4xl font-semibold text-primary">Download Agen</h1>
          <p className="text-sm text-muted">
            Verify checksums before execution. We never modify PATH automatically.
          </p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Installation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted">
            <ol className="list-decimal space-y-2 pl-6">
              <li>Download the binary and copy it to `%USERPROFILE%\\Desktop\\AgenWS\\bin`.</li>
              <li>
                Run `Get-FileHash Agent.exe -Algorithm SHA256` and compare with the published
                checksum.
              </li>
              <li>Execute `./Agent.exe config init` to configure credentials.</li>
            </ol>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Checksums</CardTitle>
          </CardHeader>
          <CardContent>
            <table className="w-full border-collapse text-left text-sm text-muted">
              <thead>
                <tr className="border-ring/40 border-b">
                  <th className="py-2">Platform</th>
                  <th className="py-2">File</th>
                  <th className="py-2">SHA-256</th>
                </tr>
              </thead>
              <tbody>
                {checksums.map((item) => (
                  <tr key={item.platform} className="border-ring/40 border-b last:border-0">
                    <td className="py-2">{item.platform}</td>
                    <td className="py-2">{item.file}</td>
                    <td className="py-2 font-mono">{item.sha256}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </Container>
    </div>
  );
}
