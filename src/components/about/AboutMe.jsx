// The About Me text shown on the Home page. See CONTENT-GUIDE.md at the repository root.
import profileImage from '../../images/my-pic.png';

const AboutMe = () => {

	return (
        <section className="py-5 sm:py-10 mt-5 sm:mt-10">
            <div className="text-center">
                <p className="font-general-medium text-2xl sm:text-4xl mb-1 text-ternary-dark dark:text-ternary-light">
                    About Me
                </p>
            </div>

            <div className="block sm:flex sm:gap-10 mt-5 sm:mt-10">
                <div className="w-full sm:w-1/4 mb-7 sm:mb-0">
                    <img src={profileImage} className="rounded-xl w-96" alt="" />
                </div>

                <div className="font-general-regular w-full sm:w-3/4 text-left space-y-5">
                    <p className="text-ternary-dark dark:text-ternary-light text-xl leading-loose">
                        I'm a software engineer with 6+ years of experience, now focused on using AI to solve real business problems and leading AI initiatives. I start with the problem, not the ticket: what the business does, who its clients are, and how the work will improve their day-to-day.
                    </p>
                    <p className="text-ternary-dark dark:text-ternary-light text-xl leading-loose">
                        Before I build, I look at the bigger picture: the company's goals, where the market is going and what competitors are doing. I weigh all of that in every decision, from the overall direction down to a single small feature, and take the initiative to act on it.
                    </p>
                    <p className="text-ternary-dark dark:text-ternary-light text-xl leading-loose">
                        My background is in hands-on engineering, from AI and full-stack software to immersive VR, and my projects show the details. As AI takes over more of the lower-level work, I have moved on to the higher-level work: deciding what to build and why, and leading the way there. I'm not tied to one kind of problem. I learn fast, stay open to change, and take on whatever matters most.
                    </p>
                    <p className="text-ternary-dark dark:text-ternary-light text-xl leading-loose">
                        I see AI as trading a small car for a Ferrari: the destination hasn't changed, but the driver now carries more responsibility. I decide where we are going and the checkpoints along the way, speed up where the road is clear, slow down where it isn't, and stand behind every result. I train my mind for this new kind of work the way I train my body for a new sport. I read a lot, build mental models and reflect on how I think, so I keep reimagining my own workflow as AI gets better.
                    </p>
                    <p className="text-ternary-dark dark:text-ternary-light text-xl leading-loose">
                        I work closely with teams, mentor developers and lead projects end to end. I ask questions early, raise concerns when I see them and speak up when something needs to change, which brings clarity to the whole team. I deliver on what I promise, with courage, craftsmanship and an old-school work ethic.
                    </p>
                    <p className="text-ternary-dark dark:text-ternary-light text-xl leading-loose">
                        Outside work, I play badminton actively and train regularly. I used to be a regular archer and archery instructor, competing in national and regional championships and winning several medals. These days I go to archery now and then, and I love hiking and exploring nature in Norway.
                    </p>
                </div>
            </div>
        </section>
	);
};

export default AboutMe;
