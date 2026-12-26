import {useEffect} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import {useHistory, useLocation} from '@docusaurus/router';
import risks from '@site/src/data/risks.json';

/** What moved from chapter 11 to the appendix page with the open questions (decision D-054): three sections and every question. The assumptions stand there too (decision D-057). */
const MOVED = [
  'open-in-the-governance',
  'open-in-the-architecture',
  'dependencies',
  ...(risks as {id: string; href: string}[]).filter((e) => e.href.startsWith('/appendix/open-questions')).map((e) => e.id),
];

/**
 * On chapter 11: sends a reader who follows an old address, such as /risks#dataset-type-choice, to the
 * open question on its own page. Pages, GitHub issues and bookmarks still use these addresses. The build
 * counts them as anchors of chapter 11, so that it still finds links that lead nowhere.
 */
export default function ForwardQuestions() {
  const {collectAnchor} = useBrokenLinks();
  MOVED.forEach(collectAnchor);
  const {hash} = useLocation();
  const history = useHistory();
  const page = useBaseUrl('/appendix/open-questions');
  useEffect(() => {
    if (MOVED.includes(hash.slice(1))) history.replace(page + hash);
  }, [hash, history, page]);
  return null;
}
