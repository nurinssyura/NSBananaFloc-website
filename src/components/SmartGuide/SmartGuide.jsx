import { useState } from "react";
import "./SmartGuide.css";

function SmartGuide() {

    const [problem, setProblem] = useState("");

    const guide = {
        ammonia: {
            cause: "Excess feed, waste accumulation, weak biofloc bacteria.",
            action: "Reduce feeding, increase aeration and apply EcoCarbon+."
        },

        oxygen: {
            cause: "Poor aeration or excessive bacterial respiration.",
            action: "Increase aeration immediately."
        },

        fish: {
            cause: "Poor water quality or disease stress.",
            action: "Check water parameters and monitor fish behaviour."
        },

        foam: {
            cause: "Organic matter accumulation.",
            action: "Maintain biofloc balance and reduce excess carbon."
        },

        smell: {
            cause: "Anaerobic decomposition.",
            action: "Increase aeration and remove sludge."
        }
    };

    return (

        <section className="guide">

            <h2>Biofloc Smart Guide</h2>

            <p>Select the problem you are facing.</p>

            <select
                value={problem}
                onChange={(e)=>setProblem(e.target.value)}
            >

                <option value="">Choose a problem...</option>

                <option value="ammonia">High Ammonia</option>

                <option value="oxygen">Low Dissolved Oxygen</option>

                <option value="fish">Fish Not Eating</option>

                <option value="foam">Too Much Foam</option>

                <option value="smell">Bad Smell</option>

            </select>

            {problem && (

                <div className="guide-result">

                    <h3>Possible Cause</h3>

                    <p>{guide[problem].cause}</p>

                    <h3>Recommended Action</h3>

                    <p>{guide[problem].action}</p>

                </div>

            )}

        </section>

    );

}

export default SmartGuide;