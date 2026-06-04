import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";

import { Card, CardContent } from "@/components/ui/card";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="h-screen flex items-center justify-center bg-muted">
      <Card className="w-96">
        <CardContent className="pt-6 space-y-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold">Chat App</h1>

            <p className="text-muted-foreground mt-2">
              Realtime chat with rooms and private messaging
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <Button onClick={() => navigate("/login")}>Login</Button>

            <Button variant="outline" onClick={() => navigate("/register")}>
              Register
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default Home;
