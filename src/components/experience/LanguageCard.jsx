import { FiFileText } from 'react-icons/fi';
import { DocLink } from '../shared/DocumentViewer';

// One spoken language: name and a plain-word level (`label`).
// An optional `certificate` ({ name, url }) adds a link that opens the certificate in the document viewer.
// Used in the Languages section on the Home page.
const LanguageCard = ({ lang }) => (
	<div className="flex h-full items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
		<p className="flex items-center gap-2 text-lg font-medium text-slate-50">
			{lang.name}
			{lang.certificate && (
				<DocLink
					url={lang.certificate.url}
					title={lang.certificate.name}
					ariaLabel={`${lang.name} certificate`}
					tooltip="View certificate"
					className="inline-flex items-center text-indigo-300 hover:text-indigo-200"
				>
					<FiFileText className="h-4 w-4" />
				</DocLink>
			)}
		</p>
		<p className="text-right text-sm text-slate-400">{lang.label}</p>
	</div>
);

export default LanguageCard;
