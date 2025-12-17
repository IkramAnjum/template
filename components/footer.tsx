import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold mb-4">Company</h3>
            <div className="flex flex-col gap-2">
              <Link href="/about">About</Link>
              <Link href="#">Contact</Link>
            </div>
          </div>
          <div>
            <h3 className="font-bold mb-4">Product</h3>
            <div className="flex flex-col gap-2">
              <Link href="#">Features</Link>
              <Link href="#">Pricing</Link>
            </div>
          </div>
          <div>
            <h3 className="font-bold mb-4">Legal</h3>
            <div className="flex flex-col gap-2">
              <Link href="#">Privacy</Link>
              <Link href="#">Terms</Link>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          © 2024 Company. All rights reserved.
        </div>
      </div>
    </footer>
  );
}