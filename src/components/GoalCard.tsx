import { Target } from "lucide-react";
import type { SessionGoal } from "../../shared/types";
import { dateTime } from "../format";
import SearchText from "./SearchText";

const statusLabels = new Map([
  ["active", "进行中"],
  ["paused", "已暂停"],
  ["blocked", "受阻"],
  ["usage_limited", "已达用量上限"],
  ["budget_limited", "已达预算上限"],
  ["complete", "已完成"],
]);

export default function GoalCard({ goal, query }: { goal: SessionGoal; query: string }) {
  return (
    <section className="goal-card" aria-label="会话目标" data-search-goal>
      <header>
        <div className="goal-card-meta">
          <h3><Target size={16} aria-hidden="true" />目标</h3>
          <time dateTime={goal.createdAt} title="目标创建时间">{dateTime(goal.createdAt)}</time>
        </div>
        <span>当前状态：{statusLabels.get(goal.status) ?? goal.status}</span>
      </header>
      <p className="goal-objective"><SearchText text={goal.objective} query={query} /></p>
      {goal.status === "blocked" && (
        <p className="goal-status-hint">Codex 记录了阻碍，已停止自动继续。具体原因可查看当时的回复。</p>
      )}
    </section>
  );
}
