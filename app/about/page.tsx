import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function About() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl text-primary md:text-5xl font-bold mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          About Us
        </h1>
        <p className="text-xl text-muted-foreground mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
          Building the future, one innovation at a time.
        </p>

        <Card className="mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
          <CardHeader>
            <CardTitle>Our Mission</CardTitle>
            <CardDescription>Empowering developers worldwide</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              We're dedicated to creating tools that make development faster, 
              easier, and more enjoyable. Our platform combines cutting-edge 
              technology with intuitive design.
            </p>
          </CardContent>
        </Card>

        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
          <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>What makes your platform different?</AccordionTrigger>
              <AccordionContent>
                We focus on developer experience, performance, and scalability. 
                Our tools are built by developers, for developers.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Is it suitable for enterprise use?</AccordionTrigger>
              <AccordionContent>
                Absolutely! We provide enterprise-grade security, support, and 
                scalability for organizations of all sizes.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>How do I get started?</AccordionTrigger>
              <AccordionContent>
                Simply sign up for a free account and follow our quick-start 
                guide. You'll be up and running in minutes.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </div>
  );
}