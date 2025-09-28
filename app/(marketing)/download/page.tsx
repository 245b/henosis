import { Container } from "@/components/layout/container";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = {
  title: "Download",
};

export default function DownloadPage() {
  return (
    <Container className="space-y-12 pt-16">
      <div>
        <h1 className="text-4xl font-semibold text-text-primary">Download Agen</h1>
        <p className="mt-4 max-w-2xl text-lg text-text-dim">
          Agen ships as a Windows x64 single executable built with Node 22 SEA. Place
          Agent.exe in your preferred tools directory and update PATH manually if desired.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Install</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="list-decimal space-y-3 pl-5 text-sm text-text-dim">
            <li>
              Download{" "}
              <code className="rounded bg-background/80 px-2 py-1">Agent.exe</code> and
              verify the checksum.
            </li>
            <li>
              Create{" "}
              <code className="rounded bg-background/80 px-2 py-1">
                %USERPROFILE%\Desktop\AgenWS\config.json
              </code>{" "}
              with your DeepSeek API key.
            </li>
            <li>
              Run{" "}
              <code className="rounded bg-background/80 px-2 py-1">
                Agent config init
              </code>{" "}
              to confirm settings.
            </li>
          </ol>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Checksums</CardTitle>
        </CardHeader>
        <CardContent>
          <table className="w-full text-left text-sm text-text-dim">
            <thead className="text-xs uppercase tracking-[0.3em]">
              <tr>
                <th className="pb-2">Build</th>
                <th className="pb-2">SHA256</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="py-2 text-text-primary">Agent.exe</td>
                <td className="py-2 font-mono text-xs">
                  0000000000000000000000000000000000000000000000000000000000000000
                </td>
              </tr>
            </tbody>
          </table>
        </CardContent>
      </Card>
    </Container>
  );
}
