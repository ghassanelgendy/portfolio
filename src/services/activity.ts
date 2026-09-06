import { getSupabase } from "../lib/supabase";
import { fetchRecentCommits } from "./github";
import type { Database } from "../types/database.types";

type BlogPostRow = Database["public"]["Tables"]["blog_posts"]["Row"];
type CertRow = Database["public"]["Tables"]["certs"]["Row"];
type ProjectRow = Database["public"]["Tables"]["projects"]["Row"];

export type ActivityKind = "commit" | "blog" | "cert" | "project";

export interface ActivityItem {
    id: string;
    kind: ActivityKind;
    label: string;
    message: string;
    url: string;
    date: string;
}

async function fetchLatestBlogPosts(limit = 5): Promise<ActivityItem[]> {
    try {
        const { data, error } = await getSupabase()
            .from("blog_posts")
            .select("*")
            .eq("status", "published")
            .order("published_at", { ascending: false })
            .limit(limit);
        if (error || !data) return [];
        return (data as BlogPostRow[])
            .filter((post) => post.published_at)
            .map((post) => ({
                id: `blog-${post.id}`,
                kind: "blog" as const,
                label: "Blog",
                message: post.title,
                url: `/blog/${post.slug}`,
                date: post.published_at as string,
            }));
    } catch {
        return [];
    }
}

async function fetchLatestCerts(limit = 5): Promise<ActivityItem[]> {
    try {
        const { data, error } = await getSupabase()
            .from("certs")
            .select("*")
            .eq("status", "published")
            .order("issue_date", { ascending: false })
            .limit(limit);
        if (error || !data) return [];
        return (data as CertRow[])
            .filter((cert) => cert.issue_date)
            .map((cert) => ({
                id: `cert-${cert.id}`,
                kind: "cert" as const,
                label: "Certification",
                message: cert.issuer ? `${cert.name} · ${cert.issuer}` : cert.name,
                url: cert.verify_url || "/skills",
                date: cert.issue_date as string,
            }));
    } catch {
        return [];
    }
}

async function fetchLatestProjects(limit = 5): Promise<ActivityItem[]> {
    try {
        const { data, error } = await getSupabase()
            .from("projects")
            .select("*")
            .eq("status", "published")
            .order("published_at", { ascending: false })
            .limit(limit);
        if (error || !data) return [];
        return (data as ProjectRow[])
            .filter((project) => project.published_at)
            .map((project) => ({
                id: `project-${project.id}`,
                kind: "project" as const,
                label: "Project",
                message: project.title,
                url: `/projects`,
                date: project.published_at as string,
            }));
    } catch {
        return [];
    }
}

async function fetchLatestCommitsAsActivity(): Promise<ActivityItem[]> {
    try {
        const commits = await fetchRecentCommits();
        return commits.map((commit) => ({
            id: `commit-${commit.id}`,
            kind: "commit" as const,
            label: commit.repo,
            message: commit.message,
            url: commit.url,
            date: commit.date,
        }));
    } catch {
        return [];
    }
}

export async function fetchActivityFeed(limit = 25): Promise<ActivityItem[]> {
    const [commits, blogPosts, certs, projects] = await Promise.all([
        fetchLatestCommitsAsActivity(),
        fetchLatestBlogPosts(),
        fetchLatestCerts(),
        fetchLatestProjects(),
    ]);

    return [...commits, ...blogPosts, ...certs, ...projects]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, limit);
}
