// Spoken languages for the Home page's Languages section. Data: languagesData in src/data/experience.js.
import { languagesData } from '../../data/experience';
import LanguageCard, { CEFR_NOTE } from './LanguageCard';

const Languages = () => (
	<>
		<ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{languagesData.map((lang) => (
				<li key={lang.name}>
					<LanguageCard lang={lang} />
				</li>
			))}
		</ul>
		<p className="mt-4 text-sm text-slate-500">{CEFR_NOTE}</p>
	</>
);

export default Languages;
