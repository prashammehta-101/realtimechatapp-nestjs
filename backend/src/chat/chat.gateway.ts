import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  WebSocketServer,
  OnGatewayDisconnect,
  OnGatewayConnection,
} from '@nestjs/websockets';

import { Server, Socket } from 'socket.io';

import { InjectModel } from '@nestjs/mongoose';

import { Model } from 'mongoose';

import { Message } from './schemas/message.schema';

@WebSocketGateway({
  cors: {
    origin: 'http://localhost:5173',
  },
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server!: Server;

  private onlineUsers = new Map();

  constructor(
    @InjectModel(Message.name)
    private messageModel: Model<Message>,
  ) {}

  handleConnection(socket: Socket) {
    console.log(`Connected: ${socket.id}`);
  }

  handleDisconnect(socket: Socket) {
    this.onlineUsers.delete(socket.id);

    this.server.emit(
      'online_users',

      Array.from(this.onlineUsers.values()),
    );

    console.log(`Disconnected: ${socket.id}`);
  }

  @SubscribeMessage('user_connected')
  handleUserConnected(
    @MessageBody()
    user: any,

    @ConnectedSocket()
    socket: Socket,
  ) {
    this.onlineUsers.set(socket.id, user);

    this.server.emit(
      'online_users',

      Array.from(this.onlineUsers.values()),
    );
  }

  @SubscribeMessage('join_room')
  handleJoinRoom(
    @MessageBody()
    room: string,

    @ConnectedSocket()
    socket: Socket,
  ) {
    socket.join(room);

    console.log(`${socket.id} joined ${room}`);
  }

  @SubscribeMessage('send_message')
  async handleMessage(
    @MessageBody()
    data: any,
  ) {
    const newMessage = await this.messageModel.create({
      username: data.username,

      room: data.room,

      text: data.message,
    });

    this.server.to(data.room).emit('receive_message', newMessage);
  }
}
