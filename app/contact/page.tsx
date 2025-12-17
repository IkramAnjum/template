import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Mail, MessageSquare, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl text-primary md:text-5xl font-bold mb-6 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
          Get In Touch
        </h1>
        <p className="text-xl text-muted-foreground mb-12 text-center animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
          We'd love to hear from you. Reach out anytime!
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            { icon: Mail, title: 'Email', desc: 'hello@example.com', delay: 0 },
            { icon: MessageSquare, title: 'Chat', desc: 'Start a conversation', delay: 100 },
            { icon: MapPin, title: 'Office', desc: 'San Francisco, CA', delay: 200 }
          ].map((contact, i) => (
            <Card 
              key={i}
              className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-2 animate-in fade-in slide-in-from-bottom-4 duration-700"
              style={{ animationDelay: `${contact.delay}ms` }}
            >
              <CardHeader>
                <div className="mx-auto mb-4 inline-block p-3 rounded-lg bg-primary/10 text-primary">
                  <contact.icon className="h-6 w-6" />
                </div>
                <CardTitle>{contact.title}</CardTitle>
                <CardDescription>{contact.desc}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>

        <Card className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
          <CardHeader>
            <CardTitle>Send us a message</CardTitle>
            <CardDescription>Fill out the form below and we'll get back to you soon</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <input 
                    type="text" 
                    className="w-full px-3 py-2 border rounded-md bg-background"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input 
                    type="email" 
                    className="w-full px-3 py-2 border rounded-md bg-background"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea 
                  className="w-full px-3 py-2 border rounded-md bg-background min-h-32"
                  placeholder="How can we help?"
                />
              </div>
              <Button className="w-full md:w-auto">Send Message</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}