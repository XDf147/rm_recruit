"use client";

import Link from "next/link";
import { ChangeEvent, FormEvent, useState } from "react";
import { APPLICATION_GROUPS } from "../../lib/groups";
import { Icon } from "../components/Icon";
import styles from "./apply.module.css";

const groupIcons: Record<(typeof APPLICATION_GROUPS)[number], string> = {
  机械组: "M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5",
  电控组: "M14 2 4 14h7l-1 8 10-12h-7z",
  硬件组: "M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3",
  算法组: "m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16",
  运营组: "m3 10 6-1 10-5v16L9 15l-6-1zm6-1v6m-4 0 2 6h3l-2-6m14-4v2",
  不确定: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 2.83c-.8.3-1 .8-1 2.17m0 3v.1",
};

export function ApplicationForm({ initialGroup }: { initialGroup?: string }) {
  const [selectedGroups, setSelectedGroups] = useState<string[]>(initialGroup ? [initialGroup] : []);
  const [fileName, setFileName] = useState("");
  const [aboutLength, setAboutLength] = useState(0);
  const [groupError, setGroupError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  function toggleGroup(group: string) {
    setMessage(null);
    setGroupError("");
    if (selectedGroups.includes(group)) {
      setSelectedGroups(selectedGroups.filter((item) => item !== group));
    } else if (selectedGroups.length >= 2) {
      setGroupError("最多选择 2 个组别，请先取消一个已选组别。");
    } else {
      setSelectedGroups([...selectedGroups, group]);
    }
  }

  function selectFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    setMessage(null);
    if (!file) return setFileName("");
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      event.target.value = "";
      setFileName("");
      return setMessage({ type: "error", text: "简历必须使用 PDF 格式" });
    }
    if (file.size > 10 * 1024 * 1024) {
      event.target.value = "";
      setFileName("");
      return setMessage({ type: "error", text: "PDF 简历不能超过 10 MB" });
    }
    setFileName(file.name);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    if (!selectedGroups.length) {
      setGroupError("请至少选择 1 个意向组别。");
      form.querySelector<HTMLInputElement>('input[name="group"]')?.focus();
      return;
    }
    setGroupError("");
    const resume = formData.get("resume");
    if (!(resume instanceof File) || !resume.size) return setMessage({ type: "error", text: "PDF 简历为必交项目" });

    setSubmitting(true);
    setMessage(null);
    try {
      const response = await fetch("/api/applications", { method: "POST", body: formData });
      const payload = (await response.json()) as { id?: string; error?: string };
      if (!response.ok || !payload.id) throw new Error(payload.error || "提交失败，请稍后重试");
      form.reset();
      setAboutLength(0);
      setSelectedGroups([]);
      setFileName("");
      setMessage({ type: "success", text: `投递成功，申请编号：${payload.id.slice(0, 8).toUpperCase()}` });
    } catch (error) {
      setMessage({ type: "error", text: error instanceof Error ? error.message : "提交失败，请稍后重试" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={submit} encType="multipart/form-data" aria-label="加入战队申请">
      <section aria-labelledby="personal-title">
        <div className={styles.title}>
          <h2 id="personal-title"><i>01</i>个人信息</h2>
          <small>以下内容均为必填</small>
        </div>
        <div className={styles.fields}>
          <label>姓名<input name="name" required autoComplete="name" maxLength={40} placeholder="请输入姓名" /></label>
          <label>手机号码<input name="phone" required type="tel" autoComplete="tel" maxLength={30} placeholder="用于接收面试通知" /></label>
          <label>年级
            <select name="year" required defaultValue="">
              <option value="" disabled>请选择年级</option>
              <option>大一</option><option>大二</option><option>大三</option><option>大四</option><option>研究生</option>
            </select>
          </label>
          <label>专业<input name="major" required maxLength={80} placeholder="请输入主修专业" /></label>
        </div>
      </section>

      <section aria-labelledby="groups-title">
        <div className={styles.title}>
          <h2 id="groups-title"><i>02</i>意向组别</h2>
          <Link href="/groups" target="_blank" rel="noreferrer">了解各组方向 <Icon name="arrow" /></Link>
        </div>
        <div className={styles.options} role="group" aria-labelledby="groups-title" aria-describedby="groups-help">
          {APPLICATION_GROUPS.map((group) => (
            <label key={group}>
              <input aria-label={group} type="checkbox" name="group" value={group}
                checked={selectedGroups.includes(group)} onChange={() => toggleGroup(group)} />
              <span>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
                  <path d={groupIcons[group]} />
                </svg>
                {group}
              </span>
            </label>
          ))}
        </div>
        <p id="groups-help" className={styles.hint} aria-live="polite">
          {groupError ? <strong>{groupError}</strong> : <>最多选择 2 个组别，已选 {selectedGroups.length} 个</>}
        </p>
      </section>

      <section aria-labelledby="intro-title">
        <div className={styles.title}>
          <h2 id="intro-title"><i>03</i>自我介绍与简历</h2>
          <small>{aboutLength} / 1000</small>
        </div>
        <textarea aria-label="自我介绍" name="about" required maxLength={1000}
          onChange={(event) => setAboutLength(event.target.value.length)}
          placeholder="聊聊你做过的项目、学到的技能，或者加入战队后想尝试的事。" />
        <label className={styles.upload} data-ready={!!fileName}>
          <input name="resume" type="file" required accept=".pdf,application/pdf" aria-label="上传 PDF 简历" onChange={selectFile} />
          <Icon name="apply" />
          <span><b>{fileName || "上传 PDF 简历"}</b><small>{fileName ? "已选择文件" : "仅支持 PDF，最大 10 MB"}</small></span>
          <em>{fileName ? "重新选择" : "选择文件"}</em>
        </label>
        <p className={styles.hint}>组长仅可查看本组及“不确定”的简历，队长可查看全部简历。</p>
      </section>

      {message && <div className={styles.message} data-type={message.type} role="status">{message.text}</div>}
      <div className={styles.submit}>
        <label><input required type="checkbox" />我同意所填信息仅用于本次战队招新与联系</label>
        <button type="submit" disabled={submitting}>{submitting ? "正在上传…" : "提交申请"}<Icon name="arrow" /></button>
      </div>
    </form>
  );
}
