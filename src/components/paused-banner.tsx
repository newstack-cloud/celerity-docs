import { Banner } from 'fumadocs-ui/components/banner';
import Link from 'fumadocs-core/link';

export default function PausedBanner() {
    return (
        <Banner className="bg-amber-100 text-amber-950 dark:bg-amber-950 dark:text-amber-100">
            <span>
                Celerity is paused and unsupported.{' '}
                <Link href="/" className="font-semibold underline underline-offset-4">
                    See its status
                </Link>
            </span>
        </Banner>
    );
}
