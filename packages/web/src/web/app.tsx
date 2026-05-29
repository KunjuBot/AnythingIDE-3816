import { Route, Switch } from "wouter";
import { Provider } from "./components/provider";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";
import { Layout } from "./components/layout";
import Index from "./pages/index";
import Code from "./pages/code";
import Schedule from "./pages/schedule";
import Assignments from "./pages/assignments";
import StudyGroups from "./pages/study-groups";
import Events from "./pages/events";
import Budget from "./pages/budget";
import Notes from "./pages/notes";
import AiHelper from "./pages/ai-helper";
import Jobs from "./pages/jobs";
import Wellbeing from "./pages/wellbeing";
import Marketplace from "./pages/marketplace";
import StudyTracker from "./pages/study-tracker";
import Extensions from "./pages/extensions";

function App() {
  return (
    <Provider>
      <Layout>
        <Switch>
          <Route path="/" component={Index} />
          <Route path="/code" component={Code} />
          <Route path="/study-tracker" component={StudyTracker} />
          <Route path="/extensions" component={Extensions} />
          <Route path="/schedule" component={Schedule} />
          <Route path="/assignments" component={Assignments} />
          <Route path="/study-groups" component={StudyGroups} />
          <Route path="/events" component={Events} />
          <Route path="/budget" component={Budget} />
          <Route path="/notes" component={Notes} />
          <Route path="/ai-helper" component={AiHelper} />
          <Route path="/jobs" component={Jobs} />
          <Route path="/wellbeing" component={Wellbeing} />
          <Route path="/marketplace" component={Marketplace} />
        </Switch>
      </Layout>
      {import.meta.env.DEV && <AgentFeedback />}
      {<RunableBadge />}
    </Provider>
  );
}

export default App;
