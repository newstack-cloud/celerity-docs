import { DocsLayout, DocsLayoutProps } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';
import { source } from '@/lib/source';
import PausedBanner from '@/components/paused-banner';

const docsOptions: DocsLayoutProps = {
  ...baseOptions(),
  tree: source.pageTree,
}
export default function Layout({ children }: LayoutProps<'/docs'>) {
  return (
    <>
      <PausedBanner />
      <DocsLayout {...docsOptions}>{children}</DocsLayout>
    </>
  );
}
