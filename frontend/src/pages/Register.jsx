import { useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../lib/axios";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
} from "@/components/ui/card";

function Register() {

  const navigate = useNavigate();

  const [username, setUsername] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleRegister = async () => {

    try {

      await api.post("/auth/register", {
        username,
        email,
        password,
      });

      navigate("/login");

    } catch (error) {
      console.log(error);
    }
  };

  return (

    <div className="h-screen flex items-center justify-center">

      <Card className="w-87.5">

        <CardContent className="space-y-4 pt-6">

          <Input
            placeholder="Username"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
          />

          <Input
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <Button
            className="w-full"
            onClick={handleRegister}
          >
            Register
          </Button>

        </CardContent>

      </Card>

    </div>
  );
}

export default Register;