import Link from 'fumadocs-core/link';
import type { ReactNode } from 'react';
import Logo from './logo';

export default function ProjectStatus() {
    return (
        <div className="mx-auto w-full max-w-3xl px-6 py-16 sm:py-24">
            <div>
                <Logo width={96} />
            </div>
            <p className="mt-8 inline-flex items-center gap-2 rounded-full border bg-fd-card px-3 py-1 text-sm font-medium">
                <span aria-hidden="true" className="size-2 rounded-full bg-amber-500" />
                Paused indefinitely since December 2026
            </p>
            <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                Celerity is no longer in active development
            </h1>
            <p className="mt-6 text-pretty text-lg text-fd-muted-foreground">
                Celerity is a backend framework for building APIs, WebSocket services, queue consumers and scheduled
                jobs from portable building blocks, so the same code can run on serverless functions or in
                containers. Work on it has stopped, with no date for picking it up again.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Link
                    href="/docs/framework"
                    className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:focus-visible:outline-indigo-500"
                >
                    Read the docs
                </Link>
                <Link href="https://github.com/newstack-cloud/celerity" className="text-sm font-semibold">
                    View the source <span aria-hidden="true">&rarr;</span>
                </Link>
            </div>

            <StatusSection title="What this means">
                <li>
                    There won&apos;t be any new features, bug fixes, security fixes or support. The planned v0 launch isn&apos;t going ahead.
                </li>
                <li>
                    <strong className="text-fd-foreground">Don&apos;t start using Celerity for anything you depend on.</strong> The published packages and runtime images will become out of date and won&apos;t be patched.
                </li>
                <li>
                    The Bluelink plugin registry, which Celerity&apos;s tooling downloads plugins from, was shut down in December 2026, and bluelink.dev will go offline in June 2027. Don&apos;t use that tooling after then.
                </li>
                <li>
                    The docs describe the design as well as what was built, so some of what they cover was never released.
                </li>
                <li>
                    The code stays public on GitHub under its existing licences.
                </li>
            </StatusSection>

            <StatusSection title="What was built">
                <li>
                    A runtime in Rust that hosts HTTP and WebSocket APIs, queue consumers and scheduled handlers, with images for Node.js and Python.
                </li>
                <li>
                    SDKs for <StatusLink href="https://github.com/newstack-cloud/celerity-node-sdk">Node.js</StatusLink>, <StatusLink href="https://github.com/newstack-cloud/celerity-python-sdk">Python</StatusLink> and <StatusLink href="https://github.com/newstack-cloud/celerity-go-sdk">Go</StatusLink>, and <StatusLink href="https://github.com/newstack-cloud/celerity-ws-client">a WebSocket client</StatusLink> for browsers and Node.js.
                </li>
                <li>
                    <StatusLink href="https://github.com/newstack-cloud/bluelink-transformer-celerity">A transformer</StatusLink> that maps Celerity applications to AWS serverless resources.
                </li>
                <li>
                    A CLI for running and testing applications locally, which is in the repository but never had a release.
                </li>
            </StatusSection>

            <StatusSection title="What wasn&apos;t finished">
                <li>
                    Deploying from the CLI.
                </li>
                <li>
                    Containerised deployments to Amazon ECS.
                </li>
                <li>
                    Support for Azure and Google Cloud, C# and workflows.
                </li>
            </StatusSection>

            <section className="mt-12 border-t pt-8">
                <h2 className="text-xl font-semibold tracking-tight">What&apos;s next</h2>
                <p className="mt-4 text-fd-muted-foreground">
                    NewStack&apos;s open source work is now focused on <StatusLink href="https://lo1.dev">lo1</StatusLink>, a tool for running
                    a whole multi-service system locally. <StatusLink href="https://github.com/newstack-cloud/bluelink">Bluelink</StatusLink>, the infrastructure tool
                    Celerity is built on, is paused too.
                </p>
            </section>
        </div>
    );
}

function StatusSection({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section className="mt-12">
            <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-fd-muted-foreground">{children}</ul>
        </section>
    );
}

function StatusLink({ href, children }: { href: string; children: ReactNode }) {
    return (
        <Link href={href} className="font-medium text-indigo-600 underline underline-offset-4 dark:text-indigo-400">
            {children}
        </Link>
    );
}
