import { Route } from "@angular/router";
import { IssuesPage } from "./issues-page/issues-page";
import { IssueDetailComponent } from "./issue-detail/issue-detail.component";
import { CommentsComponent } from "./comments/comments.component";
import { EventDetailComponent } from "./issue-detail/event-detail/event-detail.component";
import { UserReportsIssueComponent } from "./user-reports-issue/user-reports-issue";
import { MergedComponent } from "./merged/merged.component";
import { AiAnalysisComponent } from "./ai-analysis/ai-analysis.component";

export default [
  {
    path: "",
    component: IssuesPage,
  },
  {
    path: ":issue-id",
    component: IssueDetailComponent,
    resolve: [],
    children: [
      { path: "", component: EventDetailComponent },
      { path: "comments", component: CommentsComponent },
      { path: "merged", component: MergedComponent },
      { path: "user-reports", component: UserReportsIssueComponent },
      { path: "events/:event-id", component: EventDetailComponent },
      { path: "ai-analysis", component: AiAnalysisComponent },
    ],
  },
] as Route[];
