import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800">
      <Card className="w-full max-w-md mx-4 shadow-2xl">
        <CardContent className="flex flex-col items-center justify-center p-12 text-center">
          <div className="mb-8">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
              <svg
                className="w-10 h-10 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
          </div>
          
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Coming Soon
          </h1>
          
          <p className="text-muted-foreground text-lg mb-6">
            Building something amazing on Base
          </p>
          
          <div className="flex gap-2 text-sm text-muted-foreground">
            <span className="animate-pulse">●</span>
            <span>Stay tuned for updates</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
