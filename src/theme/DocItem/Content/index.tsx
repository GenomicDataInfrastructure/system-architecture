import React from 'react';
import Content from '@theme-original/DocItem/Content';
import type ContentType from '@theme/DocItem/Content';
import type {WrapperProps} from '@docusaurus/types';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import PageMeta, {type PageFrontMatter} from '@site/src/components/PageMeta';
import pages from '@site/src/data/pages.json';

const BY_SLUG = new Map((pages as {slug?: string; governance_refs: string[]; open_points: string[]}[]).map((p) => [p.slug, p]));

type Props = WrapperProps<typeof ContentType>;

// Wraps every doc page: adds the metadata header (status, owner, reviewers, audiences,
// governance references) above the page content. The governance sections and open points include
// those of the tables the page shows from src/data/*.yaml, as collected in pages.json (decision D-051).
export default function ContentWrapper(props: Props): React.JSX.Element {
  const {frontMatter} = useDoc();
  const fm = frontMatter as PageFrontMatter & {slug?: string};
  const collected = fm.slug ? BY_SLUG.get(fm.slug) : undefined; // a page without a slug must not take another page's entry
  const merged = collected ? {...fm, governance_refs: collected.governance_refs, open_points: collected.open_points} : fm;
  return (
    <>
      <PageMeta fm={merged} />
      <Content {...props} />
    </>
  );
}
