import { useEffect, useState } from "react";

import { socket } from "../socket";

import useAuthStore from "../store/authstore";

import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";

import { Card, CardContent } from "@/components/ui/card";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import { ScrollArea } from "@/components/ui/scroll-area";

import { Separator } from "@/components/ui/separator";

function Chat() {
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([]);

  const [onlineUsers, setOnlineUsers] = useState([]);

  const [room, setRoom] = useState("general");

  const [rooms, setRooms] = useState(["general"]);

  const [selectedUser, setSelectedUser] = useState(null);

  const [newRoom, setNewRoom] = useState("");

  const user = useAuthStore((state) => state.user);

  const logout = useAuthStore((state) => state.logout);

  const privateRoom = selectedUser
    ? [user.id, selectedUser.id].sort().join("-")
    : room;

  // USER CONNECTED

  const createRoom = () => {
    if (!newRoom.trim()) return;

    // prevent duplicates

    if (rooms.includes(newRoom)) return;

    setRooms((prev) => [...prev, newRoom]);
    setRoom(newRoom);

    socket.emit("join_room", newRoom);
    setNewRoom("");
  };

  useEffect(() => {
    if (user) {
      socket.emit("user_connected", user);
    }
  }, [user]);

  // JOIN ROOM

  useEffect(() => {
    socket.emit("join_room", privateRoom);
  }, [privateRoom]);

  // RECEIVE EVENTS

  useEffect(() => {
    socket.on("receive_message", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    socket.on("online_users", (users) => {
      setOnlineUsers(users);
    });

    return () => {
      socket.off("receive_message");

      socket.off("online_users");
    };
  }, []);

  // SEND MESSAGE

  const sendMessage = () => {
    if (!message.trim()) return;

    socket.emit("send_message", {
      username: user.username,

      room: privateRoom,

      message,
    });

    setMessage("");
  };

  return (
    <div className="h-screen flex">
      {/* SIDEBAR */}

      <div className="w-72 border-r bg-background flex flex-col">
        <div className="p-4 flex items-center gap-3">
          <Avatar>
            <AvatarFallback>
              {user.username?.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>

          <div>
            <h2 className="font-bold text-lg">{user.username}</h2>

            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />

              <p className="text-sm text-muted-foreground">Online</p>
            </div>
          </div>
        </div>

        <Separator />

        {/* ROOMS */}

        <div className="p-4">
          <h3 className="font-semibold mb-3">Rooms</h3>

          <div className="space-y-2">
            {rooms.map((r) => (
              <Button
                key={r}
                variant={room === r ? "default" : "outline"}
                className="w-full justify-start"
                onClick={() => {
                  setSelectedUser(null);

                  setRoom(r);
                }}
              >
                # {r}
              </Button>
            ))}
          </div>

          <div className="mt-4 flex gap-2">
            <Input
              placeholder="New room"
              value={newRoom}
              onChange={(e) => setNewRoom(e.target.value)}
            />

            <Button onClick={createRoom}>Add</Button>
          </div>
        </div>

        <Separator />

        {/* ONLINE USERS */}

        <div className="p-4 flex-1">
          <h3 className="font-semibold mb-3">Online Users</h3>

          <ScrollArea className="h-75">
            <div className="space-y-2">
              {onlineUsers
                .filter((u) => u.id !== user.id)
                .map((u) => (
                  <div
                    key={u.id}
                    onClick={() => setSelectedUser(u)}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary cursor-pointer"
                  >
                    <Avatar>
                      <AvatarFallback>
                        {u.username?.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>

                    <div>
                      <p className="font-medium">{u.username}</p>

                      <p className="text-xs text-green-500">Online</p>
                    </div>
                  </div>
                ))}
            </div>
          </ScrollArea>
        </div>

        <div className="p-4 border-t">
          <Button variant="destructive" className="w-full" onClick={logout}>
            Logout
          </Button>
        </div>
      </div>

      {/* CHAT AREA */}

      <div className="flex-1 flex flex-col">
        {/* HEADER */}

        <div className="p-4 border-b bg-background">
          <h1 className="text-xl font-bold">
            {selectedUser ? selectedUser.username : `# ${room}`}
          </h1>
        </div>

        {/* MESSAGES */}

        <ScrollArea className="flex-1 p-4">
          <div className="space-y-3">
            {messages.map((msg, index) => (
              <Card key={index}>
                <CardContent className="p-3">
                  <p className="font-semibold">{msg.username}</p>

                  <p>{msg.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </ScrollArea>

        {/* INPUT */}

        <div className="p-4 border-t flex gap-3">
          <Input
            placeholder="Type message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage();
              }
            }}
          />

          <Button onClick={sendMessage}>Send</Button>
        </div>
      </div>
    </div>
  );
}

export default Chat;
