import {
	Component,
	ChangeDetectionStrategy,
	inject,
	computed,
} from "@angular/core";
import { CommonModule } from "@angular/common";
import { MatCardModule } from "@angular/material/card";
import { IssueDetailService } from "../issue-detail/issue-detail.service";
import { MarkdownModule } from 'ngx-markdown';
import { provideMarkdown } from 'ngx-markdown';
@Component({
	selector: "gt-ai-analysis",
	templateUrl: "./ai-analysis.component.html",
	styleUrls: ["./ai-analysis.component.scss"],
	changeDetection: ChangeDetectionStrategy.OnPush,
	standalone: true,
	imports: [CommonModule, MatCardModule, MarkdownModule],
	providers: [provideMarkdown()],
})
export class AiAnalysisComponent {
	private issueService = inject(IssueDetailService);

	aiAnalysis = computed(() => this.issueService.issue()?.aiAnalysis ?? null);
} 