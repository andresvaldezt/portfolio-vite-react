export default function NotFoundPage(){
    return(
        <section className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-32">
            <p className="text-sm text-fg-subtle">404</p>
            <h1 className="text-4xl font-semibold sm:text-5xl">Page not found</h1>
            <p className="text-fg-muted">Sorry, the page you're looking for doesn't exist.</p>
            <a href="/" className="mt-4 w-fit text-sm text-accent hover:underline">Back to home</a>
        </section>
    )
}
