import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native";

export default function Home() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      <View style={styles.header}>
        <Text style={styles.logo}>Ezra Jay</Text>
      </View>

      <View style={styles.hero}>
        <View style={styles.heroText}>
          <Text style={styles.heroTitle}>
            Hi, I'm{" "}
            <Text style={styles.highlight}>
              Ezra Jay Samo Palarca
            </Text>
          </Text>

          <Text style={styles.subtitle}>
            3rd Year - Information Technology Student
          </Text>

          <Text style={styles.description}>
            Dedicated to web development and programming.
            Building modern applications and exploring
            cutting-edge technologies.
          </Text>
        </View>

        <Image
          source={{ uri: "https://scontent.fdvo1-2.fna.fbcdn.net/v/t39.30808-6/480907853_1412829703013498_2205682003680753072_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=a5f93a&_nc_eui2=AeFt8nLJia_mOj9pOgZmRleYZCGY4BHXGFZkIZjgEdcYVg7T9Ssgsn6UWa3vsZmwU3we1PIqBJyOrlCS4zIviN4x&_nc_ohc=kJRJCnOLOmMQ7kNvwElOMfR&_nc_oc=AdnkKY8QeR4zuyOZqxPg8YZCKESsuUnE3bNyhgYigez6RCBU_Hg4_exdqMyt5lfocMY&_nc_zt=23&_nc_ht=scontent.fdvo1-2.fna&_nc_gid=DCDlpOfLx2V_9u7X1Mav6Q&oh=00_AfsFRh3v7g3qz9XqFX5DmazsMAH7bNqegsM-eE89xEyPPQ&oe=69926688" }}
          style={styles.profileImg}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About Me</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Course</Text>
          <Text style={styles.cardText}>
            Bachelor in Science in Information Technology
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>School</Text>
          <Text style={styles.cardText}>
            University of Science and Technology in Southern Philippines
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Email</Text>
          <Text style={styles.cardText}>
            ezrapalarca9@gmail.com
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>My Skills</Text>

        <View style={styles.skillRow}>
          <Text style={styles.skillIcon}>🐍</Text>
          <SkillBar name="Python" percent={80} />
        </View>

        <View style={styles.skillRow}>
          <Text style={styles.skillIcon}>⚛️</Text>
          <SkillBar name="React" percent={50} />
        </View>

        <View style={styles.skillRow}>
          <Text style={styles.skillIcon}>💻</Text>
          <SkillBar name="HTML/CSS" percent={90} />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Get In Touch</Text>

        <View style={styles.contactCard}>
          <Text style={styles.contactTitle}>📧 Email</Text>
          <Text style={styles.contactText}>
            ezrapalarca9@gmail.com
          </Text>
        </View>

        <View style={styles.contactCard}>
          <Text style={styles.contactTitle}>📱 Phone</Text>
          <Text style={styles.contactText}>
            +63 9061649053
          </Text>
        </View>

        <View style={styles.contactCard}>
          <Text style={styles.contactTitle}>📍 Address</Text>
          <Text style={styles.contactText}>
            Zone 4, Pasil, Kauswaga, Cagayan de Oro City, Misamis Oriental, Philippines, 9000
          </Text>
        </View>
      </View>

    </ScrollView>
  );
}

function SkillBar({ name, percent }: { name: string; percent: number }) {
  const safePercent = Math.min(Math.max(percent || 0, 0), 100);

  return (
    <View style={{ flex: 1 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
        <Text style={{ color: "#e5e7eb" }}>{name}</Text>
        <Text style={{ color: "#3b82f6", fontWeight: 'bold' }}>{safePercent}%</Text>
      </View>

      <View style={styles.skillBar}>
        <View style={[styles.skillProgress, { width: `${safePercent}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
  },

  header: {
    paddingTop: 50,
    paddingBottom: 20,
    alignItems: "center",
  },

  logo: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#3b82f6",
  },

  hero: {
    padding: 20,
    alignItems: "center",
  },

  heroText: {
    alignItems: "center",
    marginBottom: 20,
  },

  heroTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#e5e7eb",
    textAlign: "center",
  },

  highlight: {
    color: "#3b82f6",
  },

  subtitle: {
    fontSize: 18,
    color: "#94a3b8",
    marginVertical: 10,
    textAlign: "center",
  },

  description: {
    fontSize: 16,
    color: "#94a3b8",
    textAlign: "center",
    lineHeight: 24,
  },

  profileImg: {
    width: 200,
    height: 200,
    borderRadius: 100,
    marginTop: 20,
    borderWidth: 3,
    borderColor: "#3b82f6",
  },

  section: {
    padding: 20,
  },

  sectionTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#3b82f6",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#0f172a",
    padding: 16,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#1e293b",
  },

  cardTitle: {
    color: "#3b82f6",
    fontWeight: "bold",
    marginBottom: 5,
    fontSize: 16,
  },

  cardText: {
    color: "#94a3b8",
    fontSize: 15,
  },

  skillRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    backgroundColor: "#0f172a",
    padding: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#1e293b",
  },

  skillIcon: {
    fontSize: 32,
    marginRight: 15,
  },

  skillBar: {
    height: 8,
    backgroundColor: "#1e293b",
    borderRadius: 10,
    overflow: "hidden",
    width: "100%",
  },

  skillProgress: {
    height: "100%",
    backgroundColor: "#3b82f6",
    borderRadius: 10,
  },

  contactCard: {
    backgroundColor: "#0f172a",
    padding: 16,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#1e293b",
  },

  contactTitle: {
    color: "#3b82f6",
    fontWeight: "bold",
    marginBottom: 8,
    fontSize: 18,
  },

  contactText: {
    color: "#94a3b8",
    fontSize: 15,
    lineHeight: 22,
  },
});