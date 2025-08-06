'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { Send, Search } from 'lucide-react';

const conversations = [
  { id: 1, name: 'Mama\'s Kitchen', lastMessage: 'Your order is on its way!', avatar: 'https://placehold.co/100x100.png', unread: 2, dataAiHint: 'restaurant logo' },
  { id: 2, name: 'Tunde (Rider)', lastMessage: 'I\'m at your gate.', avatar: 'https://placehold.co/100x100.png', unread: 0, dataAiHint: 'delivery rider' },
  { id: 3, name: 'HealthFirst Pharmacy', lastMessage: 'Yes, it\'s in stock. How many...', avatar: 'https://placehold.co/100x100.png', unread: 0, dataAiHint: 'pharmacy logo' },
  { id: 4, name: 'The Chop House', lastMessage: 'Thank you for your order!', avatar: 'https://placehold.co/100x100.png', unread: 1, dataAiHint: 'restaurant logo' },
];

const messagesData: { [key: number]: any[] } = {
  1: [
    { id: 1, sender: 'them', text: 'Hi there! Thank you for your order with Mama\'s Kitchen.' },
    { id: 2, sender: 'me', text: 'Hello! I was wondering if I could add an extra drink?' },
    { id: 3, sender: 'them', text: 'Unfortunately, the rider has already left with your order. But they are very close!' },
    { id: 4, sender: 'them', text: 'Your order is on its way!' },
  ],
  2: [
    { id: 1, sender: 'them', text: 'Hello, this is Tunde your delivery rider.' },
    { id: 2, sender: 'them', text: 'I\'m arriving at your location now.' },
    { id: 3, sender: 'me', text: 'Great, I\'m coming outside.' },
    { id: 4, sender: 'them', text: 'I\'m at your gate.' },
  ],
  3: [],
  4: [],
};

export default function ChatPage() {
  const [selectedConversation, setSelectedConversation] = useState(conversations[0]);
  const [messages, setMessages] = useState(messagesData[selectedConversation.id]);
  const [newMessage, setNewMessage] = useState('');

  const handleSelectConversation = (conversation: any) => {
    setSelectedConversation(conversation);
    setMessages(messagesData[conversation.id] || []);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() === '') return;
    
    const newMessages = [...messages, { id: Date.now(), sender: 'me', text: newMessage }];
    setMessages(newMessages);
    setNewMessage('');
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 h-[calc(100vh-100px)]">
      <Card className="col-span-1 md:col-span-1 lg:col-span-1 flex flex-col">
        <CardHeader className="p-4">
          <CardTitle>Conversations</CardTitle>
          <div className="relative mt-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search chats..." className="pl-10" />
          </div>
        </CardHeader>
        <ScrollArea className="flex-1">
          <CardContent className="p-0">
            {conversations.map((convo) => (
              <div
                key={convo.id}
                className={cn(
                  'flex items-center p-3 cursor-pointer border-b',
                  selectedConversation.id === convo.id ? 'bg-accent' : 'hover:bg-accent/50'
                )}
                onClick={() => handleSelectConversation(convo)}
              >
                <Avatar className="h-10 w-10">
                  <AvatarImage src={convo.avatar} alt={convo.name} data-ai-hint={convo.dataAiHint} />
                  <AvatarFallback>{convo.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="ml-3 flex-1">
                  <p className="font-semibold">{convo.name}</p>
                  <p className="text-sm text-muted-foreground truncate">{convo.lastMessage}</p>
                </div>
                {convo.unread > 0 && (
                  <div className="bg-primary text-primary-foreground text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {convo.unread}
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </ScrollArea>
      </Card>
      
      <Card className="col-span-1 md:col-span-2 lg:col-span-3 flex flex-col">
        <CardHeader className="flex flex-row items-center justify-between p-4 border-b">
            <div className="flex items-center">
                <Avatar className="h-10 w-10">
                    <AvatarImage src={selectedConversation.avatar} alt={selectedConversation.name} data-ai-hint={selectedConversation.dataAiHint} />
                    <AvatarFallback>{selectedConversation.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="ml-3">
                    <p className="font-semibold text-lg">{selectedConversation.name}</p>
                    <p className="text-sm text-green-500">Online</p>
                </div>
            </div>
        </CardHeader>
        <ScrollArea className="flex-1 p-4 bg-muted/20">
            <div className="space-y-4">
            {messages.map((msg) => (
                <div
                key={msg.id}
                className={cn('flex', msg.sender === 'me' ? 'justify-end' : 'justify-start')}
                >
                <div
                    className={cn(
                    'max-w-xs lg:max-w-md rounded-lg px-4 py-2',
                    msg.sender === 'me'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-background border'
                    )}
                >
                    <p>{msg.text}</p>
                </div>
                </div>
            ))}
            </div>
        </ScrollArea>
        <div className="p-4 border-t">
          <form onSubmit={handleSendMessage} className="flex items-center gap-2">
            <Input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your message..."
              autoComplete="off"
            />
            <Button type="submit" size="icon" disabled={!newMessage.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
