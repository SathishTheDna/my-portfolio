import { FiFileText } from 'react-icons/fi';
import { DocLink } from '../shared/DocumentViewer';

// One spoken language: name, CEFR level (or Native) and a short label.
// An optional `certificate` ({ name, url }) adds a link that opens the certificate in the document viewer.
// Used in the Languages section on the Home page.
// CEFR has no level for languages learned from birth, so the note explains 'Native' too.
export const CEFR_NOTE =
	'Levels follow the CEFR scale for learned languages: A1–A2 basic, B1–B2 independent, C1–C2 proficient. Native languages are ones I grew up speaking.';

const LanguageCard = ({ lang }) => (
	<div className="flex h-full items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
		<div>
			<p className="text-lg font-medium text-slate-50">{lang.name}</p>
			{lang.certificate && (
				<DocLink
					url={lang.certificate.url}
					title={lang.certificate.name}
					ariaLabel={`${lang.name} certificate`}
					className="mt-0.5 inline-flex items-center gap-1 text-sm text-indigo-300 hover:text-indigo-200 hover:underline underline-offset-4"
				>
					<FiFileText className="h-3.5 w-3.5" />
					Certificate
				</DocLink>
			)}
		</div>
		<p className="flex items-center gap-2 text-right text-sm text-slate-400">
			{lang.label}
			<span className="rounded-md bg-indigo-400/15 px-1.5 py-0.5 font-semibold text-indigo-200">{lang.level}</span>
		</p>
	</div>
);

export default LanguageCard;
