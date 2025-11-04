export default function Footer() {
  return (
    <footer className="bg-gray-900 py-6 sm:py-8">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 text-center">
        <p className="text-sm text-gray-400 sm:text-base leading-relaxed">
          &copy; {new Date().getFullYear()}{" "}
          <span className="font-semibold text-white">Silia El Ghazi</span>.{" "}
          All rights reserved.
        </p>
      </div>
    </footer>
  )
}
