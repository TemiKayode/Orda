'use client';

import { useState, useEffect, useRef } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { Send, Search, MessageSquare } from 'lucide-react';
import { db, auth } from '@/lib/firebase';
import { 
  collection, 
  query, 
  where, 
  onSnapshot, 
  orderBy,
  addDoc,
  serverTimestamp,
  doc,
  getDoc
} from 'firebase/firestore';
import { onAuthStateChanged, User } from 'firebase/auth';

// Hardcoded user data for demonstration purposes
// In a real app, this would come from a 'users' collection
const users: {[key: string]: {name: string, avatar: string, dataAiHint: string}} = {
  'customer1': { name: 'You', avatar: '', dataAiHint: '' },
  'riderTunde': { name: 'Tunde (Rider)', avatar: 'https://source.unsplash.com/100x100/?delivery-rider', dataAiHint: 'delivery rider' },
  'vendorMamaKitchen': { name: 'Mama\'s Kitchen', avatar: 'https://source.unsplash.com/100x100/?restaurant-logo', dataAiHint: 'restaurant logo' },
  'vendorHealthFirst': { name: 'HealthFirst Pharmacy', avatar: 'https://source.unsplash.com/100x100/?pharmacy-logo', dataAiHint: 'pharmacy logo'},
  'vendorChopHouse': { name: 'The Chop House', avatar: 'https://source.unsplash.com/100x100/?restaurant-logo', dataAiHint: 'restaurant logo' }
};


export default function ChatPage() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [conversations, setConversations] = useState<any[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<any | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      // For demonstration, we'll hardcode the user to 'customer1' if not logged in.
      // In a real app, you would enforce login.
      if (user) {
        setCurrentUser(user);
      } else {
        // Mock user for demo
        const mockUser: any = { uid: 'customer1' };
        setCurrentUser(mockUser);
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!currentUser) return;
    
    // In a real app, you would query for conversations where currentUser.uid is in participants
    // For demo purposes, we will assume the user is 'customer1'
    const q = query(collection(db, 'conversations'), where('participants', 'array-contains', 'customer1'));
    
    const unsubscribe = onSnapshot(q, async (querySnapshot) => {
      const convos = await Promise.all(querySnapshot.docs.map(async (doc) => {
        const data = doc.data();
        const otherParticipantId = data.participants.find((p: string) => p !== 'customer1');
        const otherParticipant = users[otherParticipantId] || { name: 'Unknown', avatar: 'https://source.unsplash.com/100x100/?user-icon', dataAiHint: 'user icon' };
        
        return {
          id: doc.id,
          ...data,
          name: otherParticipant.name,
          avatar: otherParticipant.avatar,
          dataAiHint: otherParticipant.dataAiHint,
        };
      }));
      setConversations(convos);
      if (!selectedConversation && convos.length > 0) {
        setSelectedConversation(convos[0]);
      }
    });

    return () => unsubscribe();
  }, [currentUser]);

  useEffect(() => {
    if (!selectedConversation) return;

    const q = query(collection(db, 'conversations', selectedConversation.id, 'messages'), orderBy('timestamp', 'asc'));

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const msgs = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        // For demo, assume sender is 'me' if it matches the mock user id
        sender: doc.data().senderId === 'customer1' ? 'me' : 'them',
      }));
      setMessages(msgs);
    });
    
    return () => unsubscribe();
  }, [selectedConversation]);
  
   useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages]);

  const handleSelectConversation = (conversation: any) => {
    setSelectedConversation(conversation);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() === '' || !currentUser || !selectedConversation) return;
    
    await addDoc(collection(db, 'conversations', selectedConversation.id, 'messages'), {
      text: newMessage,
      senderId: currentUser.uid,
      timestamp: serverTimestamp(),
    });
    setNewMessage('');
  };

  if (!currentUser) {
      return <div>Loading...</div> // Or a proper loading spinner
  }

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
                  selectedConversation?.id === convo.id ? 'bg-accent' : 'hover:bg-accent/50'
                )}
                onClick={() => handleSelectConversation(convo)}
              >
                <Avatar className="h-10 w-10">
                  <AvatarImage src={convo.avatar} alt={convo.name} data-ai-hint={convo.dataAiHint} />
                  <AvatarFallback>{convo.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="ml-3 flex-1">
                  <p className="font-semibold">{convo.name}</p>
                  <p className="text-sm text-muted-foreground truncate">{convo.lastMessage?.text}</p>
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
      
      {selectedConversation ? (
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
            <ScrollArea className="flex-1 p-4 bg-muted/20" ref={scrollAreaRef as any}>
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
      ) : (
         <Card className="col-span-1 md:col-span-2 lg:col-span-3 flex flex-col items-center justify-center bg-muted/20">
            <CardContent className="text-center">
              <MessageSquare className="h-16 w-16 mx-auto text-muted-foreground" />
              <p className="mt-4 text-muted-foreground">Select a conversation to start chatting.</p>
            </CardContent>
         </Card>
      )}
    </div>
  );
}
