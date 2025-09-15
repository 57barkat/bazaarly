export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-6 mt-12">
      <div className="container mx-auto text-center">
        <p>© 2025 MyStore. All rights reserved.</p>
        <p>
          <a href="/privacy" className="underline hover:text-gray-300">
            Privacy Policy
          </a>{' '}
          |{' '}
          <a href="/terms" className="underline hover:text-gray-300">
            Terms of Service
          </a>
        </p>
      </div>
    </footer>
  );
}
