/* eslint-disable import/namespace */
import {
  BIO,
  ProjectImages,
  PROJECTS,
  STATS,
  TECH_ARSENAL,
  WORK_EXPERIENCE,
} from "@/constants/data";
import { Image } from "expo-image";

import { LinearGradient } from "expo-linear-gradient";
import * as LucideIcons from "lucide-react-native"; // All icons in one place
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const COLORS = {
  primary: "#2563eb",
  secondary: "#1e40af",
  dark: "#0f172a",
  light: "#f8fafc",
  textGray: "#64748b",
  white: "#ffffff",
  cardBg: "#ffffff",
};

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* --- HEADER & BIO --- */}
        <LinearGradient
          colors={[COLORS.dark, COLORS.secondary]}
          style={styles.header}
        >
          <Image
            source={require("@/assets/images/Muhammad_Maruf.jpg")}
            style={styles.profileImg}
          />
          <Text style={styles.name}>Muhammad Maruf</Text>
          <Text style={styles.title}>Senior Frontend Developer</Text>
          <Text style={styles.bioText}>{BIO}</Text>
        </LinearGradient>

        <View style={styles.content}>
          {/* --- STATS SECTION (Horizontal) --- */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.statsScroll}
          >
            {STATS.map((stat, index) => {
              const IconComponent = (LucideIcons[
                stat.icon as keyof typeof LucideIcons
              ] || LucideIcons.Zap) as React.ComponentType<any>;
              return (
                <View key={index} style={styles.statCard}>
                  <IconComponent size={20} color={COLORS.primary} />
                  <Text style={styles.statValue}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
              );
            })}
          </ScrollView>

          {/* --- TECH ARSENAL (Categories) --- */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Tech Arsenal</Text>
            {TECH_ARSENAL.map((cat, idx) => (
              <View key={idx} style={styles.techCategory}>
                <Text style={styles.catTitle}>{cat.title}</Text>
                <View style={styles.techList}>
                  {cat.items.map((item, i) => (
                    <View key={i} style={styles.skillBadge}>
                      <Text style={styles.skillText}>{item.name}</Text>
                    </View>
                  ))}
                </View>
              </View>
            ))}
          </View>

          {/* --- EXPERIENCE SECTION --- */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Work Experience</Text>
            {WORK_EXPERIENCE.map((exp, index) => (
              <View key={index} style={styles.expCard}>
                <Text style={styles.roleText}>{exp.role}</Text>
                <Text style={styles.companyText}>
                  {exp.company} • {exp.period}
                </Text>
                {exp.highlights.map((point, i) => (
                  <Text key={i} style={styles.highlightText}>
                    • {point}
                  </Text>
                ))}
              </View>
            ))}
          </View>

          {/* --- PROJECTS SECTION --- */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Featured Projects</Text>
            {PROJECTS.map((project) => (
              <View key={project.id} style={styles.projectCard}>
                {/* ইমেজ সেকশন */}
                <Image
                  source={ProjectImages[project.image]}
                  style={styles.projectImage}
                  contentFit="cover"
                  transition={500} // সুন্দর স্মুথ এনিমেশনের জন্য
                />
                {/* Header & Tagline */}
                <Text style={styles.projectTitle}>{project.name}</Text>
                <Text style={styles.projectTagline}>{project.tagline}</Text>

                {/* Problem Section */}
                <View style={styles.detailBox}>
                  <Text style={styles.detailLabel}>Problem:</Text>
                  <Text style={styles.detailText}>{project.problem}</Text>
                </View>

                {/* Solution Section */}
                <View style={styles.detailBox}>
                  <Text style={styles.detailLabel}>Solution:</Text>
                  <Text style={styles.detailText}>{project.solution}</Text>
                </View>

                {/* Tech Stack List */}
                <View style={styles.techList}>
                  {project.tech.map((t, i) => (
                    <View key={i} style={styles.miniTechBadge}>
                      <Text style={styles.miniTechText}>{t}</Text>
                    </View>
                  ))}
                </View>

                {/* Achievement Section */}
                <View style={styles.achievementBox}>
                  <LucideIcons.Trophy size={14} color="#f59e0b" />
                  <Text style={styles.achievementText}>
                    {project.achievement}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.light },
  header: { padding: 30, alignItems: "center", borderBottomRightRadius: 40 },
  profileImg: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 15,
    borderWidth: 3,
    borderColor: COLORS.white,
  },
  name: { fontSize: 24, fontWeight: "bold", color: COLORS.white },
  title: { fontSize: 16, color: "#cbd5e1", marginBottom: 15 },
  bioText: {
    color: "#f1f5f9",
    textAlign: "center",
    fontSize: 13,
    lineHeight: 18,
    paddingHorizontal: 10,
  },

  content: { padding: 20 },
  statsScroll: { marginTop: -40, paddingBottom: 20 },
  statCard: {
    backgroundColor: COLORS.white,
    padding: 15,
    borderRadius: 15,
    marginRight: 15,
    alignItems: "center",
    width: 110,
    elevation: 5,
    shadowOpacity: 0.1,
  },
  statValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.dark,
    marginTop: 5,
  },
  statLabel: { fontSize: 10, color: COLORS.textGray },

  section: { marginBottom: 25 },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.dark,
    marginBottom: 15,
  },

  techCategory: { marginBottom: 15 },
  catTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.primary,
    marginBottom: 8,
  },
  techList: { flexDirection: "row", flexWrap: "wrap" },
  skillBadge: {
    backgroundColor: "#e2e8f0",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    marginRight: 6,
    marginBottom: 6,
  },
  skillText: { fontSize: 11, color: COLORS.dark },

  expCard: {
    backgroundColor: COLORS.white,
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
  },
  roleText: { fontSize: 16, fontWeight: "bold", color: COLORS.dark },
  companyText: { fontSize: 13, color: COLORS.primary, marginBottom: 8 },
  highlightText: {
    fontSize: 12,
    color: COLORS.textGray,
    marginBottom: 4,
    lineHeight: 18,
  },

  projectCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 18,
    marginBottom: 20,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    borderTopWidth: 4,
    borderTopColor: COLORS.primary,
  },
  projectImage: {
    width: "100%",
    height: 180,
    borderRadius: 12,
    marginBottom: 15,
    backgroundColor: "#f1f5f9",
  },
  projectTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.dark,
  },
  projectTagline: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: "600",
    marginBottom: 12,
  },
  detailBox: {
    marginBottom: 10,
  },
  detailLabel: {
    fontSize: 12,
    fontWeight: "bold",
    color: COLORS.dark,
    marginBottom: 2,
  },
  detailText: {
    fontSize: 13,
    color: COLORS.textGray,
    lineHeight: 18,
  },
  miniTechBadge: {
    backgroundColor: "#eff6ff",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 6,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: "#dbeafe",
  },
  miniTechText: {
    fontSize: 10,
    color: COLORS.primary,
    fontWeight: "600",
  },
  achievementBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fffbeb",
    padding: 10,
    borderRadius: 10,
    marginTop: 5,
  },
  achievementText: {
    fontSize: 12,
    color: "#92400e",
    fontWeight: "500",
    marginLeft: 8,
    flex: 1,
  },
});
