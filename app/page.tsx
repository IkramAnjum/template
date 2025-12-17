import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowRight, Zap, Shield, TrendingUp } from 'lucide-react';

export default function Home() {
  return (
    <div className="container mx-auto px-4">
      <section className="text-center py-20 animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <div className="inline-block mb-4 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium animate-in fade-in slide-in-from-top-4 duration-700">
          ✨ Welcome to the Future
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-purple-500 to-primary bg-clip-text text-transparent animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-100">
          Build Amazing Things
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
          Create powerful applications with our modern, scalable platform. 
          Fast, secure, and designed for growth.
        </p>
        <div className="flex gap-4 justify-center animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
          <Button size="lg" className="group">
            Get Started
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button size="lg" variant="outline">
            Learn More
          </Button>
        </div>
      </section>

      <section className="py-20 grid md:grid-cols-3 gap-6">
        {[
          { icon: Zap, title: 'Lightning Fast', desc: 'Optimized performance for instant results', delay: 0 },
          { icon: Shield, title: 'Enterprise Security', desc: 'Bank-level encryption and protection', delay: 100 },
          { icon: TrendingUp, title: 'Infinitely Scalable', desc: 'Grows seamlessly with your needs', delay: 200 }
        ].map((feature, i) => (
          <Card 
            key={i}
            className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-2 animate-in fade-in slide-in-from-bottom-4 duration-1000"
            style={{ animationDelay: `${feature.delay}ms` }}
          >
            <CardHeader>
              <div className="mb-4 inline-block p-3 rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="h-6 w-6" />
              </div>
              <CardTitle className="group-hover:text-primary transition-colors">
                {feature.title}
              </CardTitle>
              <CardDescription>{feature.desc}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>
    </div>
  );
}