(window.NOTES=window.NOTES||{}).rl=String.raw`
@ 1
In reinforcement learning (RL) an agent learns by trial and reward, as a child learns to ride a bicycle. No one gives the right answer; the result only shows how good the action was.
> State > Action > Reward + new state > Update > Repeat
**Different from other learning.** Supervised learning has correct labels. Unsupervised learning finds structure. RL has only a reward, which may come late.
**Explore or exploit.** Try something new, or use the best known action? A good agent does both.
@ 2
A **Markov decision process** describes the problem: states, actions, transition probabilities, rewards and a discount γ.
**Markov property.** The present state tells all that is needed; the past adds nothing.
**Return.** Total future reward, with later rewards worth less: 1, γ, γ², …
**Bellman equation.** Value now = reward now + discounted value of what comes next.
**POMDP.** The agent cannot see the true state, so it keeps a belief: a probability for each state.
@ 3
**Dynamic programming** solves an MDP when its model is known.
**Policy evaluation.** Find how good a policy is. **Policy improvement.** Act greedily on those values.
**Policy iteration** repeats both. **Value iteration** joins them in one update.
**Why it converges.** Each Bellman update shrinks the error by at least γ (a contraction). Banach's theorem then promises one fixed point, reached from any start.
@ 4
**Monte Carlo** needs no model. Play full episodes and average the returns.
**First visit** counts only the first time a state appears in an episode; **every visit** counts all.
**On-policy** learns about the policy it follows. **Off-policy** learns about one policy from another's experience, corrected by **importance sampling**.
**MCTS.** Selection, expansion, simulation, backpropagation; used in game playing.
@ 5
**Temporal difference (TD)** learning updates after every step, using its own next estimate. It needs no model and no complete episode.
**SARSA** is on-policy; **Q-learning** is off-policy.
**DQN.** A neural network in place of the Q-table, made stable by experience replay and a target network.
**Double DQN** stops over-estimation. **Dueling DQN** separates the state's value from the action's advantage.
@ 6
**Planning** improves a policy by using a model. **Learning** improves it by real experience. **Dyna** does both.
**When the model is wrong**, the plan fails; Dyna-Q+ gives a bonus for actions not tried for a long time.
**Prioritized sweeping** updates first where values change most. **Trajectory sampling** updates only states actually met.
**Decision-time planning** thinks about the present state only: heuristic search, rollout and MCTS.
? 8 | 1 | In-Sem 2025: 8, In-Sem 2024: 6 | Define reinforcement learning and explain it with examples.
**Definition:** RL is a kind of machine learning in which an agent learns to act in an environment by receiving rewards and penalties, so as to maximize total reward over time.
> Agent > Action > Environment > Reward and new state > Agent
**Example 1, robot in a maze**
| Element | Value
| Agent | Robot
| State | Current cell
| Action | Up, down, left, right
| Reward | +10 at exit, −1 per step, −5 for a wall
- At first it moves at random.
- Paths that reach the exit sooner give a higher total.
- After many trials it learns the shortest path.
**Example 2, playing chess:** state = board, action = legal move, reward = +1, 0 or −1 at the end. The program improves by playing itself.
**Example 3, recommendations:** state = user history, action = item shown, reward = click or watch time.
**Features:** no labels, delayed reward, trial and error, actions affect later data.
**Key trade-off:** exploration (try new moves) against exploitation (use the best known).
For 6 marks, write the definition, diagram and one example in full.
? 8 | 1 | In-Sem 2025: 8 | What are the elements of reinforcement learning?
**Basic parts:** agent (learner) and environment (all that surrounds it).
**Main elements**
- **Policy (π):** the way of behaving; maps states to actions. It may be deterministic, a = π(s), or stochastic, π(a given s).
- **Reward signal (r):** a number received after each action; defines the goal in the short term.
- **Value function (V, Q):** expected total future reward; shows what is good in the long run.
= V(s) = E[ Rt+1 + γRt+2 + γ²Rt+3 + … ]
- **Model (optional):** predicts the next state and reward. Methods with it are model-based; without it, model-free.
**Also needed:** state, action, discount factor γ and an exploration rule.
| Element | Tic-tac-toe example
| State | Board position
| Action | Mark a cell
| Policy | Which cell in each position
| Reward | +1 win, 0 draw, −1 loss
| Value | Chance of winning from here
| Model | Rules plus opponent's likely move
**Reward versus value:** a sweet gives quick reward, but healthy food has more long-term value. Choose actions by value, not only by immediate reward.
> Policy chooses action > Environment returns reward > Value is updated > Policy improves
? 7 | 1 | In-Sem 2025: 7, In-Sem 2024: 4 | Explain the scope and limitations of reinforcement learning.
**Scope**
- Games: chess, Go, Atari.
- Robotics: walking, grasping.
- Traffic signals and driving decisions.
- Recommendation and advertising.
- Finance, energy control and network routing.
- Best for step-by-step decisions with a clear goal and a chance to practise.
**Limitations**
- **Sample inefficiency:** may need millions of trials.
- **Reward design:** a poor reward gives unwanted behaviour.
- **Delayed reward:** hard to know which action helped.
- **Unsafe exploration:** trying random actions can cause damage.
- **Large state spaces:** heavy computation.
- **Weak transfer:** a small change in the task may need new training.
- **Hard to explain and reproduce.**
**Example of poor reward:** a cleaning robot paid per piece of dirt collected may drop dirt and pick it up again.
**When not to use:** if labelled answers exist, supervised learning is simpler.
For 4 marks, explain any four limitations.
? 7 | 1 | In-Sem 2025: 7 | Give applications where RL is combined with other machine learning algorithms.
| Combination | How they work together | Application
| RL + CNN | CNN reads images, RL chooses actions | Atari, robot vision
| RL + RNN or LSTM | Memory of past observations | Dialogue, trading
| RL + supervised learning | Learn from experts, then improve | AlphaGo, driving
| RL + clustering | Group users, then learn per group | Recommendation
| RL + language model | Human preference gives reward | Chat assistants (RLHF)
| RL + evolutionary methods | Evolve policies or settings | Robot control
| RL + forecasting | Predict demand, then act | Energy, stock control
**Example, self-driving car:** a supervised CNN detects lanes and people; an RL policy decides speed and lane change.
**Example, AlphaGo:** learned from human games, improved by self-play, and used tree search to choose moves.
**Benefit:** other methods give perception and prediction; RL adds decision making. **Challenge:** more complex and harder to debug.
? 6 | 1 | In-Sem 2024: 6 | Define RL and compare it with other machine learning techniques.
RL trains an agent to choose actions that maximize total reward through interaction.
| Point | Supervised | Unsupervised | Reinforcement
| Data | Labelled | Unlabelled | Experience from interaction
| Feedback | Correct answer | None | Reward, may be late
| Goal | Predict | Find structure | Best sequence of actions
| Order of data | Usually independent | Independent | Sequential
| Exploration | Not needed | Not needed | Needed
| Algorithms | SVM, regression | K-means, PCA | Q-learning, PPO
| Example | Spam filter | Customer groups | Game playing
**Key difference:** in RL the agent's own actions decide which data it sees next.
? 5 | 1 | In-Sem 2024: 5 | Describe the development of reinforcement learning.
**Three early threads:** trial-and-error in psychology (Thorndike's law of effect, 1911), optimal control and dynamic programming (Bellman, 1950s), and temporal difference ideas (Samuel's checkers, 1959).
- **1988:** Sutton formalizes TD learning.
- **1989:** Watkins introduces Q-learning.
- **1992:** TD-Gammon plays backgammon at expert level.
- **2013 to 2015:** DQN learns Atari games from pixels.
- **2016:** AlphaGo defeats Lee Sedol.
- **2017 onward:** PPO, robotics, and human feedback for language models.
**Trend:** from small tables and theory to deep networks and real use.
? 5 | 1 | In-Sem 2024: 5 | How has RL influenced robotics and autonomous systems?
- **Locomotion:** legged robots learn to walk on rough ground.
- **Manipulation:** arms learn to grasp unknown objects from camera images.
- **Navigation:** drones and mobile robots avoid obstacles.
- **Autonomous driving:** lane change and speed decisions.
- **Sim-to-real:** training in simulation, with random variations, then transfer to a real robot.
**Influence:** robots adapt by experience, with less hand-written control.
**Challenges:** safety, wear during training, difference between simulation and reality.
**Example:** a robot arm practises thousands of grasps in simulation before touching a real cup.
? 4 | 1 | In-Sem 2024: 4 | Explain practical applications of reinforcement learning.
- **Games:** AlphaGo learned winning strategies.
- **Robotics:** walking and picking objects.
- **Recommendation:** choosing videos to keep long-term interest.
- **Traffic control:** signals adapt to queues to reduce waiting.
- **Energy:** cooling control in data centres.
- **Healthcare:** research on treatment plans over time.
For each, name the action and reward: for traffic, the action is the signal phase and the reward is less waiting time.
? 8 | 2 | In-Sem 2025: 8, In-Sem 2024: 6 | Explain the Bellman equations for state and action values, how to solve them, and their significance.
The **Bellman equation** writes the value of a state as the immediate reward plus the discounted value of the next state.
**For a policy π (expectation form)**
= Vπ(s) = Σa π(a|s) Σs′ P(s′|s, a) [ R + γ Vπ(s′) ]
= Qπ(s, a) = Σs′ P(s′|s, a) [ R + γ Σa′ π(a′|s′) Qπ(s′, a′) ]
**For the best policy (optimality form)**
= V*(s) = max a Σs′ P(s′|s, a) [ R + γ V*(s′) ]
= Q*(s, a) = Σs′ P(s′|s, a) [ R + γ max a′ Q*(s′, a′) ]
**How to solve**
- **Directly:** the expectation form is linear, so V = (I − γP)⁻¹R; only for small problems.
- **Value iteration:** start with V = 0 and apply the optimality form until the change is small.
- **Policy iteration:** evaluate, improve, repeat.
- **Without a model:** Monte Carlo, TD, Q-learning.
**Example,** γ = 0.9: from s1 the action gives reward 5 and leads to s2; s2 returns to itself with reward 1.
- V(s2) = 1 + 0.9V(s2), so V(s2) = 10.
- V(s1) = 5 + 0.9 × 10 = 14.
**Significance:** breaks a long problem into one-step parts; it is the base of dynamic programming, TD learning, Q-learning and DQN.
For 6 marks, give both value forms and the significance.
? 8 | 2 | In-Sem 2025: 8, In-Sem 2024: 4 | Explain infinite horizons and the utility of sequences.
**Horizon** is the number of steps over which rewards count.
- **Finite horizon:** ends after N steps. The best action may depend on the time left, so the policy is non-stationary.
- **Infinite horizon:** no fixed end. The best action depends only on the state, so the policy is **stationary**.
**Utility of a sequence** is the total worth of its rewards.
- **Additive:** U = R0 + R1 + R2 + …; may be infinite in an endless task.
- **Discounted:** later rewards count less.
= U = R0 + γR1 + γ²R2 + … , 0 ≤ γ < 1
**The discounted sum is finite:**
= U ≤ Rmax / (1 − γ)
**Example:** reward 1 at each step, γ = 0.9: U = 1/(1 − 0.9) = 10.
| γ | Behaviour
| Near 0 | Short-sighted, wants reward now
| Near 1 | Far-sighted, plans ahead
**Comparing sequences,** γ = 0.5: A = (0, 0, 8) gives 2; B = (3, 0, 0) gives 3; so B is preferred. With γ = 0.9, A gives 6.48, so A is preferred.
**Other ways to keep utility finite:** terminal states that are always reached, or average reward per step.
**Why discount:** the future is uncertain, early reward is useful, and the mathematics converges.
For 4 marks, write only about infinite horizons.
? 7 | 2 | In-Sem 2025: 7, In-Sem 2024: 4 | Explain the Markov property in detail.
**Statement:** the future depends only on the present state and action, not on how the agent got there.
= P(St+1 | St, At) = P(St+1 | S0, A0, S1, A1, …, St, At)
**Meaning:** the state holds all information from the past that matters.
**Example 1, chess:** the present board is enough to choose a move; the order of earlier moves hardly matters.
**Example 2, weather chain**
| Today | Tomorrow sunny | Tomorrow rainy
| Sunny | 0.8 | 0.2
| Rainy | 0.4 | 0.6
If today is sunny, rain tomorrow has probability 0.2 whatever happened last week. Each row sums to 1.
**When it fails:** one picture of a moving ball does not show its direction.
**Repair:** enlarge the state, for example position plus velocity, or the last four frames; or use a recurrent network.
**Importance**
- Makes Bellman equations possible.
- Values and policies need only the current state.
- Saves memory and computation.
**Chain of models:** Markov process (S, P) → Markov reward process (adds R, γ) → Markov decision process (adds A).
? 7 | 2 | In-Sem 2025: 7 | Explain POMDPs with a suitable example.
In a **partially observable MDP** the agent cannot see the true state; it receives only an observation that gives a hint.
= POMDP = (S, A, P, R, Ω, O, γ)
- Ω is the set of observations; O(o | s′, a) is the chance of seeing o.
**Belief state b:** a probability for each possible state, updated after each step.
= b′(s′) = η · O(o | s′, a) · Σs P(s′ | s, a) b(s), where η makes the sum 1
**Tiger example:** a tiger is behind the left or right door. Actions: listen, open left, open right. Listening is correct 85% of the time.
- Start: b(left) = 0.5.
- Hear the tiger on the left: b(left) = 0.85 × 0.5 / (0.85 × 0.5 + 0.15 × 0.5) = 0.85.
- Hear it on the left again: 0.85² / (0.85² + 0.15²) = 0.97.
- Now open the right door.
> Belief > Choose action > Observe > Update belief > Repeat
**Value iteration in POMDPs** works over beliefs. The value function is piecewise linear and convex, made of alpha vectors; exact solution is very costly, so approximations are used.
**Uses:** robot navigation with noisy sensors, medical diagnosis, dialogue systems.
? 6 | 2 | In-Sem 2024: 6 | Identify the key components of an MDP and explain how they formalize RL.
= MDP = (S, A, P, R, γ)
| Component | Meaning | Delivery robot
| S | States | Location, battery
| A | Actions | Move, charge
| P(s′|s, a) | Chance of next state | 90% moves as asked
| R | Reward | +10 delivery, −1 step
| γ | Discount | 0.9
| π | Policy | What to do in each state
**How it formalizes RL**
- The agent-environment loop becomes a sequence S0, A0, R1, S1, A1, R2, …
- The goal becomes one number to maximize: E[ Σ γᵗ Rt+1 ].
- Uncertainty is held in P.
- The Markov property allows Bellman equations.
- If P and R are known, use planning; if not, use learning.
**Solution:** an optimal policy π* that is best in every state; at least one exists for a finite MDP.
? 5 | 2 | In-Sem 2024: 5 | Discuss the difference between policy evaluation and policy improvement.
| Point | Policy evaluation | Policy improvement
| Question | How good is this policy? | Can we do better?
| Input | Policy π | Value Vπ
| Output | Value Vπ | New policy π′
| Equation | Bellman expectation | Greedy choice (argmax)
| Name | Prediction | Control
= Evaluation: V(s) ← Σa π(a|s) Σ P [ R + γV(s′) ]
= Improvement: π′(s) = argmax a Σ P [ R + γV(s′) ]
**Policy improvement theorem:** the greedy policy is at least as good as the old one in every state.
> Evaluate > Improve > Evaluate > Improve > No change: optimal
**Example:** evaluation shows that "right" leads to a state worth 8 and "left" to one worth 3; improvement changes the policy to "right".
? 5 | 2 | In-Sem 2024: 5 | Explain the assumption about sequences of rewards in RL.
The agent must be able to prefer one reward sequence to another, such as (1, 2, 2) or (2, 3, 4).
**Stationary preference assumption:** if two sequences start with the same reward, the preference between them is the same as between their remaining parts.
= [r, a1, a2, …] ≻ [r, b1, b2, …] if and only if [a1, a2, …] ≻ [b1, b2, …]
**Result:** only two forms of utility are consistent with it.
- Additive: U = r0 + r1 + r2 + …
- Discounted: U = r0 + γr1 + γ²r2 + …
**Reward hypothesis:** every goal can be stated as maximizing expected total reward.
**Example,** γ = 0.5: (1, 2, 4) has U = 1 + 1 + 1 = 3.
? 9 | 3 | End-Sem 2024: 9, End-Sem 2025: 6 | Explain dynamic programming and how it solves MDPs; describe planning in MDPs.
**Dynamic programming (DP)** solves a large problem by joining solutions of smaller overlapping ones and storing them. It needs two things that every MDP has:
- **Optimal substructure:** the Bellman equation splits the problem.
- **Overlapping subproblems:** state values are reused.
**Planning** means finding a good policy from a known model (P and R), without new experience.
- **Prediction:** given MDP and π, find Vπ.
- **Control:** given MDP, find V* and π*.
| Problem | Equation | Algorithm
| Prediction | Bellman expectation | Iterative policy evaluation
| Control | Expectation plus greedy step | Policy iteration
| Control | Bellman optimality | Value iteration
**Value iteration**
= Vk+1(s) = max a Σ P(s′|s, a) [ R + γVk(s′) ]
> Start V = 0 > Update every state > Change < θ? > Extract greedy policy
**Example:** states A → B → Goal; each move costs −1, γ = 1, V(Goal) = 0.
| Sweep | V(A) | V(B)
| 0 | 0 | 0
| 1 | −1 | −1
| 2 | −2 | −1
| 3 | −2 | −1
The values are stable: A is two steps from the goal, B is one.
**Forms:** synchronous (all states together), asynchronous (in any order, in place).
**Advantages:** exact and guaranteed to converge for γ < 1. **Limits:** needs a full model, and the number of states grows very fast with each variable (curse of dimensionality). Each sweep costs about |S|²|A|.
? 9 | 3 | End-Sem 2024: 9, End-Sem 2025: 5 | State the Banach fixed point theorem and its significance in dynamic programming.
**Definitions**
- **Metric space:** a set with a distance d. It is **complete** if every Cauchy sequence converges inside it.
- **Contraction:** a mapping T with a constant 0 ≤ γ < 1 such that
= d(T(x), T(y)) ≤ γ · d(x, y) for all x, y
- **Fixed point:** x* with T(x*) = x*.
**Theorem:** if T is a contraction on a non-empty complete metric space, then T has exactly one fixed point x*, and the sequence xk+1 = T(xk) converges to x* from any start.
= d(xk, x*) ≤ γᵏ · d(x0, x*)
**Outline of proof**
- d(xk+1, xk) ≤ γᵏ d(x1, x0), so the steps shrink geometrically.
- For m > k, d(xm, xk) ≤ γᵏ/(1 − γ) · d(x1, x0), so the sequence is Cauchy and has a limit x*.
- T is continuous, so T(x*) = x*.
- If y* is also fixed, d(x*, y*) = d(T(x*), T(y*)) ≤ γ d(x*, y*), which forces d = 0. So it is unique.
**Simple example:** T(x) = 0.5x + 1. From 0: 1, 1.5, 1.75, … → 2, and T(2) = 2.
**Significance in DP**
- Value functions with the max norm form a complete space.
- Bellman operators are γ-contractions on it.
- So Vπ and V* **exist and are unique**.
- Policy evaluation and value iteration **converge from any start**.
- It gives the **speed**: with γ = 0.9, an error of 100 falls below 1 after about 44 sweeps.
For 5 marks, give the theorem, the example and the significance.
? 9 | 3 | End-Sem 2024: 9, End-Sem 2025: 7 | Prove the contraction mapping property of the Bellman expectation and optimality operators.
**Max norm:** ‖V − U‖ = max over s of |V(s) − U(s)|.
**Bellman expectation operator**
= (TπV)(s) = Σa π(a|s) [ R(s, a) + γ Σs′ P(s′|s, a) V(s′) ]
**Proof**
- Subtract; the reward terms cancel:
= |TπV(s) − TπU(s)| = γ | Σa π(a|s) Σs′ P(s′|s, a) [V(s′) − U(s′)] |
- Take the absolute value inside:
= ≤ γ Σa π(a|s) Σs′ P(s′|s, a) |V(s′) − U(s′)|
- Each difference is at most ‖V − U‖, and the probabilities sum to 1:
= ≤ γ ‖V − U‖
- True for every s, so ‖TπV − TπU‖ ≤ γ‖V − U‖. ∎
**Bellman optimality operator**
= (T*V)(s) = max a [ R(s, a) + γ Σs′ P(s′|s, a) V(s′) ]
**Fact used:** |max f(a) − max g(a)| ≤ max |f(a) − g(a)|.
**Proof**
= |T*V(s) − T*U(s)| ≤ max a γ | Σs′ P(s′|s, a) [V(s′) − U(s′)] |
= ≤ max a γ Σs′ P(s′|s, a) ‖V − U‖ = γ ‖V − U‖
- So ‖T*V − T*U‖ ≤ γ‖V − U‖. ∎
**Meaning:** each update brings any two value functions closer by at least the factor γ.
**Result by Banach's theorem:** Tπ has the unique fixed point Vπ and T* has V*, so repeated updates converge to them.
**Example:** γ = 0.9 and ‖V − U‖ = 10. After one update the gap is at most 9, after two 8.1.
**Condition:** γ must be less than 1.
? 9 | 3 | End-Sem 2024: 9, End-Sem 2025: 5 | State and explain the principle of optimality in MDPs.
**Statement (Bellman):** an optimal policy has the property that, whatever the first state and decision, the remaining decisions must form an optimal policy for the state that results.
**Simply:** every tail of a best path is itself a best path.
**Example, shortest route:** if the best route from Pune to Delhi passes through Indore, its Indore-Delhi part must be the best route from Indore to Delhi. Otherwise, replacing that part would give a better whole route.
**In MDPs:** a policy is optimal from s if and only if it is optimal from every state s′ reachable from s.
= V*(s) = max a Σs′ P(s′|s, a) [ R + γV*(s′) ]
- One best action now, plus optimal behaviour afterwards.
**Worked example,** γ = 1:
| From | Action | Reward | To
| A |  | 2 | B
| A | y | 5 | C
| B | go | 9 | End
| C | go | 3 | End
- Work backward: V(B) = 9, V(C) = 3.
- V(A) = max(2 + 9, 5 + 3) = 11, so choose x, although y has the larger first reward.
**Consequences**
- The problem can be solved backward or by iteration.
- Acting greedily on V* is optimal.
- Value iteration is justified.
- A finite MDP has at least one deterministic stationary optimal policy.
**Conditions:** the Markov property and additive (or discounted) rewards. It fails if the reward depends on the whole past, unless that is added to the state.
For 5 marks, give the statement, route example and equation.
? 6 | 3 | End-Sem 2025: 6 | Explain iterative policy evaluation and policy iteration.
**Iterative policy evaluation** finds Vπ by repeated Bellman expectation updates.
= Vk+1(s) = Σa π(a|s) Σs′ P(s′|s, a) [ R + γVk(s′) ]
- Start with V = 0; stop when the largest change is below θ.
**Policy iteration** finds π*.
> Start any π > Evaluate Vπ > π′ = greedy(Vπ) > Changed? > Repeat, else stop
= π′(s) = argmax a Σ P [ R + γVπ(s′) ]
- Each new policy is at least as good; a finite MDP has finitely many policies, so it ends at the optimum.
| Policy iteration | Value iteration
| Full evaluation, then improve | One update with max
| Few, costly rounds | Many, cheap sweeps
| Keeps an explicit policy | Policy extracted at the end
**Example:** in a 4 × 4 grid with −1 per step, the greedy policy after a few rounds is the shortest path.
? 5 | 3 | End-Sem 2025: 5 | Prove convergence of policy evaluation and value iteration.
**Policy evaluation:** Vk+1 = TπVk, and Vπ = TπVπ. Since Tπ is a γ-contraction in the max norm:
= ‖Vk+1 − Vπ‖ = ‖TπVk − TπVπ‖ ≤ γ ‖Vk − Vπ‖
Repeating this k times:
= ‖Vk − Vπ‖ ≤ γᵏ ‖V0 − Vπ‖ → 0, since γ < 1
**Value iteration:** Vk+1 = T*Vk, and V* = T*V*. In the same way:
= ‖Vk − V*‖ ≤ γᵏ ‖V0 − V*‖ → 0
So both converge from any V0, at a geometric rate. ∎
**Stopping rule:** if ‖Vk+1 − Vk‖ < ε, then ‖Vk+1 − V*‖ ≤ γε / (1 − γ).
? 9 | 4 | End-Sem 2024: 9, End-Sem 2025: 8 | Describe Monte Carlo methods in model-free RL and Monte Carlo control.
**Monte Carlo (MC) methods** learn values by averaging returns from complete episodes. They need no transition or reward model.
**Law used:** the average of many sample returns approaches the expected return.
**Prediction**
> Play an episode with π > Compute return G for each state > Average > Repeat
= V(s) ← V(s) + (1/N(s)) [ G − V(s) ]
- First-visit and every-visit versions differ in which returns are counted.
**Example:** returns from state s in three episodes are 6, 10 and 8, so V(s) = 8.
**Control** finds the best policy. Without a model, V(s) cannot tell which action is best, so we learn **Q(s, a)**.
> Generate episode > Update Q(s, a) > Make policy greedy > Repeat
**Need for exploration:** a greedy policy never tries some actions. Remedies:
- **Exploring starts:** begin at random state-action pairs.
- **ε-greedy:** random action with probability ε, best action otherwise.
- **Off-policy:** another policy explores.
**On-policy MC control:** follow an ε-greedy policy, update Q with the return, and reduce ε slowly.
| Point | Dynamic programming | Monte Carlo
| Model | Needed | Not needed
| Bootstraps | Yes | No
| Update | Every sweep | End of episode
| Bias | From start values | Unbiased (first visit)
| Variance | None from sampling | High
**Advantages:** learns from real or simulated experience, can study only the states of interest. **Limits:** only for tasks that end, slow, high variance.
**Use:** blackjack, mountain car.
? 8 | 4 | End-Sem 2024: 8 | Explain per-decision importance sampling and its significance in off-policy learning.
**Off-policy setting:** we want values for the target policy π but have data from the behaviour policy b. **Importance sampling** corrects each return by a ratio.
= ρ(t to T−1) = Π π(Ak|Sk) / b(Ak|Sk)
**Ordinary form:** multiplies the whole return by the full product.
**Problem:** the reward Rt+1 cannot depend on later actions, yet it is multiplied by their ratios too. These extra factors have expected value 1, so they add only variance.
**Per-decision form:** multiply each reward only by the ratios up to that step.
= G = ρt Rt+1 + γ ρt ρt+1 Rt+2 + γ² ρt ρt+1 ρt+2 Rt+3 + …
**Example:** two steps, each with π = 1 and b = 0.5, so each ratio is 2. Rewards 1 and 2, γ = 1.
- Ordinary: 2 × 2 × (1 + 2) = 12.
- Per-decision: 2 × 1 + (2 × 2) × 2 = 10.
**Significance**
- Same expected value as the ordinary form, so still unbiased.
- Usually lower variance, most of all in long episodes.
- Safe learning from old logs, human data or an exploring policy.
- A base for off-policy TD and eligibility trace methods.
**Condition (coverage):** b must give non-zero chance to every action that π may take.
**Limit:** ratios can still grow large when π and b differ greatly.
? 12 | 4 | End-Sem 2025: 12 | Explain discounting-aware and per-decision importance sampling with examples.
**Background:** in off-policy learning, data comes from b but values are wanted for π. The correction is the ratio
= ρ(t to h) = Π (k = t to h) π(Ak|Sk) / b(Ak|Sk)
Ordinary importance sampling uses the full product on the whole return: unbiased, but with very high variance. Both methods below remove needless ratios.
**1. Per-decision importance sampling**
- **Idea:** reward Rk+1 depends only on actions up to time k. Later ratios have expected value 1, so drop them.
= G = ρ0 R1 + γ ρ0ρ1 R2 + γ² ρ0ρ1ρ2 R3 + …
**2. Discounting-aware importance sampling**
- **Idea:** treat discounting as a chance of stopping. After each step the return ends with probability 1 − γ and goes on with probability γ.
- **Flat partial return:** the plain sum up to step h, with no discount.
= Ḡ(0 to h) = R1 + R2 + … + Rh
- The full discounted return is a weighted sum of these:
= G0 = (1 − γ) Σ (h = 1 to T−1) γ^(h−1) Ḡ(0 to h) + γ^(T−1) Ḡ(0 to T)
- Each part is multiplied only by the ratios up to its own end h.
**Common example:** T = 2, rewards R1 = 1, R2 = 2, γ = 0.5; each ratio is 1/0.5 = 2.
| Method | Working | Estimate
| Ordinary | (2 × 2) × (1 + 0.5 × 2) | 8
| Per-decision | 2 × 1 + 0.5 × 4 × 2 | 6
| Discounting-aware | 0.5 × 2 × 1 + 0.5 × 4 × 3 | 7
**Check without ratios:** 0.5 × 1 + 0.5 × 3 = 2 = 1 + 0.5 × 2, so the split of the return is correct.
**Extreme case:** if γ = 0, only R1 matters. Ordinary sampling still multiplies by all later ratios; both new methods use only the first.
| Point | Per-decision | Discounting-aware
| Uses structure of | Order of rewards | Discount factor
| Splits | Each reward | Partial returns
| Needs γ < 1 to help | No | Yes
| Bias (ordinary average) | None | None
| Effect | Lower variance | Lower variance
**Weighted version:** dividing by the sum of ratios, not by the number of episodes, gives slight bias but much lower variance.
**Use:** learning from logged data, such as testing a new recommendation policy on records of the old one.
**Conclusion:** both keep the correct expected value and reduce variance by removing ratios that do not affect the reward in question.
? 8 | 4 | End-Sem 2024: 8, End-Sem 2025: 4 | Explain the difference between on-policy and off-policy learning.
**On-policy:** learns the value of the same policy that chooses the actions.
**Off-policy:** learns about a **target policy** π while a different **behaviour policy** b chooses the actions.
| Point | On-policy | Off-policy
| Policies | One | Two
| Example | SARSA, on-policy MC | Q-learning, DQN
| Learns | Value with exploration included | Value of the best policy
| Old or other data | Mostly cannot reuse | Can reuse
| Variance | Lower | Higher
| Stability | Better | May diverge with approximation
| Correction | Not needed | Importance sampling or max
**Updates**
= SARSA: Q(s, a) ← Q + α [ r + γQ(s′, a′) − Q ] , a′ is the action really taken
= Q-learning: Q(s, a) ← Q + α [ r + γ max Q(s′, a′) − Q ]
**Example, cliff walking:** the shortest path runs along a cliff edge. SARSA knows that it sometimes slips when exploring, so it takes a safer path. Q-learning learns the edge path, which is optimal, but falls now and then while exploring.
**Everyday example:** learning to drive by driving yourself is on-policy; learning by watching others is off-policy.
**Choice:** on-policy when mistakes in training are costly; off-policy when data is costly or already recorded.
For 4 marks, write the definitions and four table rows.
? 9 | 4 | End-Sem 2024: 9, End-Sem 2025: 6 | Describe Monte Carlo Tree Search and where it is used.
**MCTS** is a planning method that builds a search tree from the present state, using random simulations to judge moves.
> Selection > Expansion > Simulation > Backpropagation > Repeat > Play best move
- **Selection:** from the root, follow the child with the highest score until a node with untried moves.
= UCB1 = wins / visits + c · √( ln(parent visits) / visits )
- The first part exploits good moves; the second explores rarely tried ones.
- **Expansion:** add one new child.
- **Simulation (rollout):** play to the end with random or simple moves.
- **Backpropagation:** update wins and visits along the path.
- When time is over, play the most visited move.
**Example,** root visited 10 times, c = 1.4:
| Move | Wins / visits | UCB1
| A | 5 / 7 | 0.71 + 1.4 × 0.57 = 1.52
| B | 1 / 3 | 0.33 + 1.4 × 0.88 = 1.56
B is chosen next, because it has been tried less, although A wins more often.
**Advantages**
- Needs only the rules, no evaluation function.
- Can stop at any time with an answer.
- Grows the tree where moves look promising.
**Limits:** may miss a narrow trap, needs many simulations, needs a model.
**Uses:** Go (AlphaGo joins MCTS with neural networks), chess, video games, scheduling and route planning.
? 6 | 4 | End-Sem 2025: 6 | Explain first-visit and every-visit Monte Carlo methods.
Both estimate V(s) by averaging returns; they differ when a state occurs more than once in an episode.
**First-visit:** use only the return after the first occurrence. **Every-visit:** use the return after each occurrence.
**Example,** γ = 1. Episode: A (+3) → A (+2) → B (−4) → end.
- Return from first A = 3 + 2 − 4 = 1. From second A = 2 − 4 = −2.
- First-visit: V(A) = 1.
- Every-visit: V(A) = (1 + (−2)) / 2 = −0.5.
- V(B) = −4 in both.
| Point | First-visit | Every-visit
| Samples per episode | At most one per state | Many
| Bias | Unbiased | Biased, shrinks with data
| Samples independent | Yes | No
| Bookkeeping | Must check first visit | Simpler
Both converge to Vπ as visits grow.
? 9 | 5 | End-Sem 2024: 9, End-Sem 2025: 6 | Compare model-based and model-free RL: advantages, disadvantages and applications.
**Model-based:** the agent has or learns P(s′|s, a) and R, and uses them to plan. Examples: value iteration, Dyna, MCTS.
**Model-free:** the agent learns values or a policy straight from experience. Examples: Q-learning, SARSA, DQN, PPO.
> Model-based: Experience > Model > Planning > Policy
> Model-free: Experience > Value or policy
| Point | Model-based | Model-free
| Real samples needed | Few | Many
| Computation per step | High | Low
| Main risk | Wrong model gives a wrong plan | Slow learning
| Can look ahead | Yes | No
| Change of goal | Plan again quickly | Learn again
| Final performance | Limited by the model | Often higher
| Ease of building | Harder | Easier
**Advantages of model-based:** saves costly real trials, allows "what if" checks before acting, and explains expected results.
**Disadvantages:** hard to model complex worlds; errors add up over long plans.
**Advantages of model-free:** simple, works when the world is too complex to model, no model bias.
**Disadvantages:** needs much experience, unsafe exploration, poor transfer to a new goal.
| Applications | Type
| Chess and Go with known rules | Model-based
| Robot arm with costly trials | Model-based
| Atari from pixels | Model-free
| Advertising and recommendation | Model-free
**Example:** a taxi driver with a map plans a new route when a road closes (model-based). One who knows only habits must find it by trial (model-free).
**Combination:** Dyna learns from real steps and from simulated ones.
? 9 | 5 | End-Sem 2024: 9 | Describe the Q-learning algorithm and its main components.
**Q-learning** (Watkins, 1989) is a model-free, off-policy TD control method that learns the best action values directly.
= Q(s, a) ← Q(s, a) + α [ r + γ max a′ Q(s′, a′) − Q(s, a) ]
**Components**
- **Agent, environment, state, action, reward.**
- **Q-table:** one value for each state-action pair.
- **Learning rate α:** share of the new information accepted.
- **Discount γ:** weight of the future.
- **ε-greedy policy:** explores with probability ε.
- **TD target:** r + γ max Q(s′, a′). **TD error:** target minus old value.
**Algorithm**
> Set Q = 0 > Observe s > Choose a (ε-greedy) > Get r, s′ > Update Q > s = s′ > Until end
**Worked example:** Q(s, a) = 2, r = 1, Q values in s′ are 4 and 3, α = 0.5, γ = 0.9.
- Target = 1 + 0.9 × 4 = 4.6
- TD error = 4.6 − 2 = 2.6
- New Q = 2 + 0.5 × 2.6 = 3.3
**Why off-policy:** it may act at random, yet it updates with the best next action.
**Convergence:** reaches Q* for a finite MDP if every pair is visited without end and α decreases properly.
**Advantages:** simple, no model, learns the best policy while exploring.
**Limits:** the table grows with states, over-estimates because of max, cannot handle continuous actions directly.
**Uses:** grid worlds, traffic lights, simple games.
? 9 | 5 | End-Sem 2024: 9 | Discuss Double DQN and its advantages over DQN.
**Problem in DQN:** the same network both selects and evaluates the best next action.
= DQN target: y = r + γ max a′ Q(s′, a′; θ⁻)
Q values contain random errors. The max tends to pick a value that is too high, so targets are over-estimated, and the error spreads through later updates.
**Illustration:** if all true values are 0 but estimates are +1, 0 and −1, the max is +1, not 0.
**Double DQN** (van Hasselt, 2015) splits the two jobs:
= y = r + γ Q( s′, argmax a′ Q(s′, a′; θ) ; θ⁻ )
- **Online network θ** selects the action.
- **Target network θ⁻** evaluates it.
> s′ > Online net: choose a* > Target net: value of a* > Target y > Loss > Update θ
**Worked example:** r = 1, γ = 0.9.
| Next action | Online Q | Target Q
| a1 | 5.0 | 3.0
| a2 | 4.0 | 4.5
- DQN: y = 1 + 0.9 × 4.5 = 5.05
- Double DQN: online selects a1; y = 1 + 0.9 × 3.0 = 3.7
| Point | DQN | Double DQN
| Select and evaluate | Same network | Different networks
| Bias | Over-estimates | Much smaller
| Stability | Lower | Higher
| Extra network | None | None, uses the target net
**Advantages:** more accurate values, steadier training, better policies in many Atari games, only one line of code changed.
**Limits:** may under-estimate slightly; the two networks are not fully independent.
**Rest unchanged:** experience replay, ε-greedy, periodic copy θ⁻ ← θ.
? 9 | 5 | End-Sem 2024: 9, End-Sem 2025: 6 | Explain temporal difference learning.
**TD learning** updates a value after each step from the reward and the estimated value of the next state. It joins sampling (from Monte Carlo) with bootstrapping (from DP).
**TD(0)**
= V(s) ← V(s) + α [ r + γV(s′) − V(s) ]
- **TD target:** r + γV(s′)
- **TD error:** δ = r + γV(s′) − V(s)
> In s > Act > Get r, s′ > Compute δ > Update V(s) > Continue
**Worked example:** V(s) = 5, r = 2, V(s′) = 6, γ = 0.9, α = 0.1.
- δ = 2 + 5.4 − 5 = 2.4
- V(s) = 5 + 0.24 = 5.24
**Everyday example:** you expect a 30-minute journey. After 10 minutes, traffic makes you expect 35 more. You correct your estimate at once, without waiting to arrive.
| Point | DP | Monte Carlo | TD
| Model needed | Yes | No | No
| Learns each step | By sweep | No, at the end | Yes
| Bootstraps | Yes | No | Yes
| Variance | None from sampling | High | Low
| Bias | Yes, at start | No | Yes, at start
| Continuing tasks | Yes | No | Yes
**TD control**
= SARSA (on-policy): uses Q(s′, a′) of the action taken
= Q-learning (off-policy): uses max Q(s′, a′)
**Extensions:** n-step TD and TD(λ) lie between TD(0) and Monte Carlo.
**Advantages:** online, works in endless tasks, often faster than MC. **Limits:** depends on starting values, sensitive to α.
? 12 | 5 | End-Sem 2025: 12 | Explain deep Q-networks using single-layer and convolutional neural networks.
**Need:** a Q-table is impossible when there are very many states; an 84 × 84 image with 256 grey levels has 256^7056 possible values. A **deep Q-network (DQN)** learns Q(s, a; θ) and generalizes to similar states.
**1. Single-layer network**
> State vector > One layer of weights > One Q-value per action
= Q(s, a) = Wa · s + ba
- Suits small states such as CartPole (4 numbers, 2 actions): 4 × 2 + 2 = 10 parameters.
- Simple and fast.
- Can learn only linear relations, needs hand-made features and ignores image structure.
**2. Convolutional network** (DeepMind, 2015)
| Layer | Details | Output
| Input | Last 4 grey frames | 84 × 84 × 4
| Conv 1 | 32 filters 8 × 8, stride 4, ReLU | 20 × 20 × 32
| Conv 2 | 64 filters 4 × 4, stride 2, ReLU | 9 × 9 × 64
| Conv 3 | 64 filters 3 × 3, stride 1, ReLU | 7 × 7 × 64
| Fully connected | ReLU | 512
| Output | Linear | One Q per action
- Four frames show movement.
- Filters find objects anywhere on the screen.
- One forward pass gives Q for all actions.
| Point | Single layer | CNN
| Input | Few numbers | Raw images
| Features | By hand | Learned
| Relation | Linear | Non-linear
| Parameters | Few | About 1.7 million
| Hardware | CPU | GPU
**Training**
= Loss = [ r + γ max a′ Q(s′, a′; θ⁻) − Q(s, a; θ) ]²
- **Experience replay:** store (s, a, r, s′) and train on random batches; breaks correlation and reuses data.
- **Target network θ⁻:** copied from θ at intervals, so targets stay steady.
- **ε-greedy:** ε falls from 1.0 to 0.1.
- **Reward clipping** to the range −1 to 1.
> Act > Store > Sample batch > Compute target > Gradient step > Copy target sometimes
**Example, Breakout:** state = four frames; actions = left, right, stay, fire; reward = bricks broken. The network learns to aim at the side and send the ball behind the wall.
**Advantages:** learns from pixels; one design for many games.
**Limits:** discrete actions only, many samples, over-estimation. **Improvements:** Double DQN, Dueling DQN, prioritized replay.
? 6 | 5 | End-Sem 2025: 6 | Explain the separate target network and its role in computing target Q-values.
**Problem:** if one network gives both the prediction and the target, each update also moves the target. It is like a dog chasing its own tail; training may oscillate or diverge.
**Solution:** keep two networks with the same structure.
- **Online network θ:** updated at every step.
- **Target network θ⁻:** frozen, and used only for targets.
= y = r + γ max a′ Q(s′, a′; θ⁻) ; for a final state y = r
= Loss = ( y − Q(s, a; θ) )²
**Updating θ⁻**
- **Hard:** copy θ⁻ ← θ every C steps, such as 10,000.
- **Soft:** θ⁻ ← τθ + (1 − τ)θ⁻, with τ about 0.005.
**Example:** r = 1, γ = 0.9, target net's best Q = 5: y = 5.5. It stays 5.5 for this sample until the next copy.
**Benefit:** stable learning. **Cost:** double memory and slightly old targets.
? 6 | 5 | End-Sem 2025: 6 | Explain Double DQN and Dueling DQN.
**Double DQN** removes over-estimation by using two networks for two jobs.
= y = r + γ Q( s′, argmax a′ Q(s′, a′; θ) ; θ⁻ )
- Online net selects the action, target net gives its value.
**Dueling DQN** changes the network structure. After the shared layers it splits in two:
> Image > Conv layers > V(s) stream + A(s, a) stream > Combine > Q(s, a)
= Q(s, a) = V(s) + [ A(s, a) − mean A(s, ·) ]
- V(s): how good the state is. A(s, a): how much better this action is than the average.
- Example: V = 10, A = (2, 0, −2) gives Q = (12, 10, 8).
- Useful when many actions make no difference, such as an empty road.
| Double DQN | Dueling DQN
| Changes the target | Changes the architecture
| Fixes over-estimation | Learns state value faster
They can be used together.
? 9 | 6 | End-Sem 2024: 9 | Explain how an agent can adapt when its planning model is inaccurate.
A model may be wrong because it learned from few samples, the world is random, the approximation is poor, or the **environment has changed**. Planning then gives a poor policy.
**Two cases**
- **Too optimistic:** the model promises reward that is not there. The agent goes, fails and soon corrects the model.
- **Too pessimistic:** the world has become better, but the model does not know. The agent never looks, so the error may stay. This is the harder case.
**Example, blocking maze:** the short path closes and a longer one opens. Dyna-Q walks into the block, updates its model and finds the new path.
**Example, shortcut maze:** a shorter path opens. Dyna-Q keeps to the old path and may never find it.
**Dyna-Q+ solution:** add a bonus for actions not tried for a long time.
= Planning reward = r + κ√τ
- τ is the time since the last real try and κ a small constant.
- Long-ignored actions look attractive, so they are tested again.
> Act > Compare result with prediction > Update model > Re-plan > Explore old choices
**Other ways to adapt**
| Method | How it helps
| Keep exploring (ε-greedy) | Finds changes
| Weight recent data more | Forgets the old world
| Prioritized sweeping | Spreads a change quickly to earlier states
| Uncertainty estimates | Trusts the model only where it is sure
| Short planning horizon | Errors add up less
| Several models (ensemble) | Disagreement shows doubt
| Model-free fallback | Corrects by real reward
**Key idea:** this is exploration against exploitation again: exploring here means testing the model.
**Real example:** a delivery robot times its corridors again every few days, in case a closed door has opened.
? 8 | 6 | End-Sem 2024: 8, End-Sem 2025: 6 | Explain rollout algorithms and heuristic search, and how they improve decisions.
Both are **decision-time planning**: they look ahead from the present state, choose one action and then discard most of the work.
**Rollout algorithm**
> Present state > Try each action > Simulate many episodes with base policy > Average returns > Choose best
= Q(s, a) ≈ (1/N) Σ Gi
- The average approximates the value of taking a and then following the base policy.
- Choosing the best action is one step of **policy improvement**, so the result is at least as good as the base policy when the estimates are accurate.
- No value function for all states is stored.
**Example:** in backgammon, from one position:
| Move | Average of 1,000 rollouts
| A | 0.42
| B | 0.55
| C | 0.38
Choose B. (Illustrative figures.)
**Choices:** a better base policy gives better decisions but slower simulation; more rollouts lower the variance. Rollouts run easily in parallel, and poor moves can be stopped early.
**Heuristic search**
- Builds a tree of possible future states from the present one.
- Applies an approximate value function at the leaves and backs values up to the root.
- Deeper search usually gives better actions. Effort is spent only on states that may follow soon.
- Example: chess programs.
| Rollout | Heuristic search
| Simulated episodes | Tree of states
| Uses a base policy | Uses a value function at leaves
| Average of returns | Backed-up maximum
**Link:** MCTS is a rollout method that also grows a tree and remembers results.
? 8 | 6 | End-Sem 2024: 8, End-Sem 2025: 6 | Explain the Dyna architecture and how it integrates planning, acting and learning.
**Dyna** (Sutton) uses each real experience in two ways: to improve the value function directly, and to improve a model that then creates simulated experience.
> Policy/value > Acting > Real experience > Direct RL + Model learning > Model > Planning > Policy/value
| Process | What happens
| Acting | Choose an action, ε-greedy
| Direct RL | Update Q from the real step
| Model learning | Store s, a → r, s′
| Planning | Update Q from n simulated steps
**Dyna-Q algorithm**
- Observe s and choose a.
- Take a; get r and s′.
- Direct update:
= Q(s, a) ← Q(s, a) + α [ r + γ max Q(s′, a′) − Q(s, a) ]
- Model(s, a) ← (r, s′).
- Repeat n times: pick a state-action pair seen before, get r and s′ from the model, and make the same update.
**Example:** in a maze, only the last step before the goal gets value in the first episode. With n = 0 the value moves back about one cell per episode. With n = 50, planning spreads it over much of the maze by the second episode.
**Advantages:** far fewer real steps, simple, one update rule for learning and planning, and planning can run in spare time.
**Limits:** a wrong model misleads; memory and computation grow. **Extension:** Dyna-Q+ gives a bonus for actions long untried.
? 9 | 6 | End-Sem 2024: 9 | Discuss real-time dynamic programming, its advantages and limitations.
**RTDP** is an asynchronous form of value iteration that updates only the states the agent visits in real or simulated trajectories.
= V(s) ← max a Σs′ P(s′|s, a) [ R + γV(s′) ]
> Start state > Update V(s) > Act greedily > Next state > Repeat to goal > New trial
- It needs a model, as DP does.
- It chooses states by **on-policy trajectory sampling**, not by sweeping through all.
**Example:** a race car on a track with thousands of position-speed states. Ordinary DP updates all, even those the car can never reach. RTDP updates only those near the driven line and finds a nearly optimal path with a fraction of the work.
| Point | Conventional DP | RTDP
| States updated | All, in sweeps | Visited only
| Order | Fixed | By trajectory
| Acting while computing | Usually after | At the same time
| Policy | Complete | For relevant states
| Ends when | Change is small | Greedy path is stable
**Advantages**
- Skips irrelevant states, so it suits large problems.
- Gives a usable policy early and improves with time.
- Works while the agent acts.
- For some problems (such as undiscounted episodic tasks with a goal, negative step rewards and optimistic start values) it converges to an optimal policy on relevant states without visiting every state.
**Limitations**
- Needs a correct model.
- Rarely visited states stay poor, so unusual events are handled badly.
- Convergence depends on start values and conditions.
- Each update still looks at all next states.
- Slow to finish the last few states; labelled RTDP improves this.
**Uses:** robot navigation, shortest path with uncertainty, control.
? 6 | 6 | End-Sem 2025: 6, End-Sem 2025: 5 | Explain trajectory sampling and real-time dynamic programming.
**Trajectory sampling:** choose which states to update by simulating episodes with the current policy, not by sweeping through all states.
> Start state > Follow policy in model > Update each state met > Repeat
- Concentrates on states that really occur; ignores unreachable ones.
- Fast early progress in large problems. In the long run it may repeat known states, where uniform updates can do better.
**Real-time dynamic programming (RTDP):** trajectory sampling with value iteration updates.
= V(s) ← max a Σ P(s′|s, a) [ R + γV(s′) ]
| Trajectory sampling | RTDP
| A way to choose states | A full algorithm
| Works with any update | Uses the DP optimality update
**With respect to learning:** the values improve while the agent acts, and effort follows its experience.
**Example:** a chess planner studies only positions that occur in play, not all legal ones.
The 2025 paper asked this in both options, for 6 and 5 marks.
? 6 | 6 | End-Sem 2025: 6 | Explain multi-agent reinforcement learning with rollout and policy iteration.
**Multi-agent RL:** several agents act in one environment; each one's result depends on the others. It may be cooperative, competitive or mixed.
**Difficulty:** if m agents have s choices each, there are sᵐ joint actions. With 10 agents and 5 actions that is 5¹⁰, nearly 10 million.
**One-agent-at-a-time rollout (Bertsekas)**
- Start from a base policy for all agents.
- Agent 1 chooses its best action by rollout, assuming the others follow the base policy.
- Agent 2 does the same, knowing agent 1's choice, and so on.
> Base policy > Agent 1 improves > Agent 2 improves > … > New joint policy
- The work falls from sᵐ to s × m = 50 per decision, while cost improvement over the base policy is kept.
**Policy iteration:** use the new policy as the next base and repeat. It converges to an agent-by-agent optimum, which may not be the overall best.
**Example:** warehouse robots choose routes in turn, so they avoid each other.
? 5 | 6 | End-Sem 2025: 5 | Explain planning at decision time and its importance.
**Decision-time planning** starts when the agent reaches a state; it plans to choose one action for that state, then starts again at the next.
**Background planning** improves values for many states in advance, as in Dyna.
| Background | Decision time
| Before the state is met | When the state is met
| Many states | Present state
| Fast reply | Needs time to think
| Dyna, DP | Heuristic search, rollout, MCTS
**Importance**
- Puts all effort on the present decision.
- Useful when there are too many states to store.
- More thinking time gives better choices.
**Example:** a chess program thinks for a minute per move. It is less suitable for braking a car, which needs an answer in milliseconds.
? 6 | 3 |  | Explain policy improvement in policy iteration and how it leads to convergence.
**Policy improvement** makes a new policy that is greedy on the value of the old one.
= π′(s) = argmax a Σ P(s′|s, a) [ R + γVπ(s′) ]
**Policy improvement theorem:** if Qπ(s, π′(s)) ≥ Vπ(s) for every state, then Vπ′(s) ≥ Vπ(s) for every state.
**Reason:** taking the better action once and then following π is no worse; applying the same argument at each later step gives the new policy.
> π0 > Evaluate > Improve > π1 > Evaluate > Improve > … > π*
**Why it converges**
- Each round is at least as good as the last.
- If nothing changes, Vπ satisfies the Bellman optimality equation, so π is optimal.
- A finite MDP has at most |A|^|S| policies, and none better is left, so it must stop.
**Example:** with 3 states and 2 actions there are only 8 policies; it usually stops after 2 or 3 rounds.
**Note:** if two actions tie, keep the old one, or the policy may switch for ever.
? 6 | 3 |  | Differentiate between policy iteration and value iteration.
| Point | Policy iteration | Value iteration
| Equation | Bellman expectation, then greedy | Bellman optimality
| Steps | Full evaluation, then improvement | One combined update
| Work per round | High | Low
| Number of rounds | Few | Many
| Keeps a policy | Yes, in every round | No, taken at the end
| Starts from | Any policy | Any values
| Stops when | Policy does not change | Values change less than θ
| Good for | Fewer actions or states | Large action checks with cheap sweeps
= PI: V = evaluation of π; π(s) = argmax a Σ P[R + γV]
= VI: V(s) ← max a Σ P[R + γV(s′)]
**Same points:** both need a model and reach the optimal policy for γ < 1.
**Link:** value iteration is policy iteration with evaluation cut to one sweep. **Modified policy iteration** uses a few sweeps and is often fastest.
**Example:** on a grid, policy iteration may need 3 rounds of many sweeps; value iteration may need 20 light sweeps.
? 6 | 4 |  | Define importance sampling and explain its role in reinforcement learning.
**Importance sampling** estimates an average under one distribution using samples from another, by weighting each sample.
= Eπ[X] = Eb[ (π(x)/b(x)) · X ]
**In RL:** data comes from behaviour policy b, but we want the value of target policy π.
= ρ = Π π(A|S) / b(A|S) ; V(s) ≈ average of ρG
**Example:** b chooses left or right with 0.5 each; π chooses left with 0.9. Left gives 10, right gives 0.
- Ratio for left = 1.8, for right = 0.2.
- Weighted average = 0.5 × 1.8 × 10 + 0.5 × 0.2 × 0 = 9, the true value for π. The plain average, 5, is wrong.
**Two forms:** **ordinary** divides by the number of episodes (unbiased, high variance); **weighted** divides by the sum of ratios (slight bias, lower variance).
**Role:** off-policy learning, reuse of old data, safe testing of a new policy, exploration by one policy while learning another.
**Condition:** b must try every action that π may take.
? 9 | 4 |  | How does importance sampling relate to the exploration-exploitation trade-off?
**The trade-off:** to earn reward, the agent should **exploit** its best action; to find better ones, it must **explore**. One policy cannot do both perfectly.
**On-policy answer:** a compromise such as ε-greedy. It learns the value of a policy that still explores, so it is never fully optimal while ε > 0.
**Off-policy answer:** separate the two roles.
| Policy | Role
| Behaviour b | Explores and creates data
| Target π | Exploits; the policy we want
**Importance sampling is the bridge.** Data made by b does not match π, so each return is corrected:
= ρ = Π π(Ak|Sk) / b(Ak|Sk) ; V(s) = average of ρG
> b explores > Collect returns > Weight by ρ > Learn value of π > Improve π
**Example:** one state, two actions. π always takes A (reward 10). b takes A and B with 0.5 each; B gives 2.
- For A, ρ = 1/0.5 = 2; for B, ρ = 0/0.5 = 0.
- Estimate = 0.5 × 2 × 10 + 0.5 × 0 × 2 = 10, the correct value of π.
- Meanwhile b keeps checking B, so if B improves the agent will know.
**The amount of exploration has a price**
| Behaviour policy | Exploration | Ratios | Variance
| Close to π | Little | Near 1 | Low
| Very random | Much | Very large or 0 | High
So more exploration gives wider knowledge but noisier estimates. Over 10 steps with ratio 2 each, one episode gets weight 1,024.
**Coverage:** b must give some chance to every action of π. This makes a minimum of exploration necessary.
**Ways to control variance:** weighted importance sampling, per-decision ratios, clipping, keeping b fairly close to π.
**Conclusion:** importance sampling does not remove the trade-off, but it lets the agent explore with one policy while learning a purely exploiting one.
? 8 | 4 |  | Discuss advantages and limitations of Monte Carlo methods compared with other approaches.
**Monte Carlo (MC)** averages complete returns.
**Advantages**
- No model needed, unlike dynamic programming.
- Unbiased returns, since it does not rely on its own estimates.
- Can study only the states of interest.
- Works with simulation.
- Less harmed when the Markov property does not fully hold.
- Simple to understand.
**Limitations**
- Must wait for the end of the episode, so not for endless tasks.
- High variance, since a return contains many random steps.
- Slow to learn when episodes are long.
- Needs exploration to visit all actions.
- Off-policy ratios can become very large.
| Point | DP | MC | TD
| Model | Yes | No | No
| Bootstraps | Yes | No | Yes
| Update time | Sweep | End of episode | Every step
| Bias | From estimates | None | Some
| Variance | None from sampling | High | Low
| Endless tasks | Yes | No | Yes
**Example, driving home:** MC corrects its estimate of travel time only after arriving; TD corrects at each junction; DP needs a full map with traffic probabilities.
**Choose MC** for short games such as blackjack or when a simulator is available; **TD** for online control; **DP** when the model is known and small.
**Middle path:** n-step methods and TD(λ) join MC and TD.
? 9 | 5 |  | Describe Dueling DQN and how it improves on traditional DQN.
**Idea:** in many states the choice of action hardly matters. A plain DQN must still learn each Q(s, a) separately. **Dueling DQN** (Wang and others, 2016) learns the worth of the state and the worth of each action apart.
= Q(s, a) = V(s) + A(s, a)
- **V(s), value:** how good it is to be in this state.
- **A(s, a), advantage:** how much better this action is than usual.
**Architecture**
> Image > Convolution layers > Split: V stream + A stream > Combine > Q-values
| Part | Output
| Shared convolution layers | Features
| Value stream | One number
| Advantage stream | One number per action
**Problem of identity:** Q = 12 could be 10 + 2 or 11 + 1. So the average advantage is subtracted:
= Q(s, a) = V(s) + [ A(s, a) − (1/|A|) Σ A(s, a′) ]
**Worked example:** V = 10; advantages = 3, 1, −1. Average = 1.
- Q = 10 + 2 = 12, 10 + 0 = 10, 10 − 2 = 8. The first action is chosen.
**Driving example:** on an empty road, V is high and all advantages are near 0. When a car appears, the advantage of steering becomes large.
| Point | DQN | Dueling DQN
| Output path | One stream | Two streams, joined
| Learns state value | Indirectly | Directly
| One update improves | One action | V, and so all actions
| Many similar actions | Slow | Fast
| Extra parameters | None | A few more
**Improvements**
- Faster learning, since V is updated at every step.
- Better policy when there are many actions.
- More stable ranking of close Q-values.
- Same training method, so it joins easily with Double DQN and prioritized replay.
**Limits:** little gain when every action matters; still only for discrete actions.
**Training:** experience replay, target network and the usual loss (y − Q)².
? 5 | 6 |  | Compare expected updates and sample updates.
| Point | Expected update | Sample update
| Uses | All possible next states | One sampled next state
| Needs | Distribution model | Sample model or real step
| Cost | High: b next states | Low: one
| Sampling error | None | Yes
| Step size α | Not needed | Needed
| Example | Value iteration | Q-learning
= Expected: Q(s, a) = Σ P(s′|s, a) [ r + γ max Q(s′, a′) ]
= Sample: Q(s, a) ← Q(s, a) + α [ r + γ max Q(s′, a′) − Q(s, a) ]
**Example,** γ = 1, r = 0: next values are 10 (chance 0.8) and 0 (chance 0.2).
- Expected: Q = 8 at once.
- Sample: from Q = 5 with α = 0.1, seeing 10 gives 5.5; it nears 8 after many samples.
**Choice:** with a large number of next states and little time, sample updates give more improvement for the same work.
`;
