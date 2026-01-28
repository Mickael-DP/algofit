import {
    BorderRadius,
    Colors,
    Fonts,
    Shadows,
    Spacing,
} from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { ExerciceDetail } from "@/utils/exerciceDetails";
import {
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

interface ExerciceModalProps {
  visible: boolean;
  exercice: ExerciceDetail | null;
  onClose: () => void;
}

export default function ExerciceModal({
  visible,
  exercice,
  onClose,
}: ExerciceModalProps) {
  const { colorScheme } = useTheme();
  const colors = Colors[colorScheme];

  if (!exercice) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable
          style={[styles.modalContent, { backgroundColor: colors.surface }]}
          onPress={(e) => e.stopPropagation()}
        >
          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Header */}
            <View style={styles.header}>
              <Text
                style={[
                  styles.title,
                  { color: colors.text, fontFamily: Fonts.title },
                ]}
              >
                {exercice.nom}
              </Text>
              <Pressable onPress={onClose} style={styles.closeButton}>
                <Text
                  style={[styles.closeText, { color: colors.textSecondary }]}
                >
                  ✕
                </Text>
              </Pressable>
            </View>

            {/* Description */}
            <View style={styles.section}>
              <Text
                style={[
                  styles.sectionTitle,
                  { color: colors.tint, fontFamily: Fonts.titleSemiBold },
                ]}
              >
                DESCRIPTION
              </Text>
              <Text
                style={[
                  styles.description,
                  { color: colors.textSecondary, fontFamily: Fonts.body },
                ]}
              >
                {exercice.description}
              </Text>
            </View>

            {/* Muscles principaux */}
            <View style={styles.section}>
              <Text
                style={[
                  styles.sectionTitle,
                  { color: colors.tint, fontFamily: Fonts.titleSemiBold },
                ]}
              >
                MUSCLES PRINCIPAUX
              </Text>
              <View style={styles.musclesList}>
                {exercice.musclesPrincipaux.map((muscle, index) => (
                  <View
                    key={index}
                    style={[
                      styles.muscleTag,
                      {
                        backgroundColor: colors.surfaceElevated,
                        borderColor: colors.tint,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.muscleText,
                        { color: colors.tint, fontFamily: Fonts.bodySemiBold },
                      ]}
                    >
                      {muscle}
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Muscles secondaires */}
            {exercice.musclesSecondaires.length > 0 && (
              <View style={styles.section}>
                <Text
                  style={[
                    styles.sectionTitle,
                    {
                      color: colors.textSecondary,
                      fontFamily: Fonts.titleSemiBold,
                    },
                  ]}
                >
                  MUSCLES SECONDAIRES
                </Text>
                <View style={styles.musclesList}>
                  {exercice.musclesSecondaires.map((muscle, index) => (
                    <View
                      key={index}
                      style={[
                        styles.muscleTag,
                        {
                          backgroundColor: colors.background,
                          borderColor: colors.border,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.muscleText,
                          {
                            color: colors.textSecondary,
                            fontFamily: Fonts.body,
                          },
                        ]}
                      >
                        {muscle}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {/* Conseils */}
            <View style={styles.section}>
              <Text
                style={[
                  styles.sectionTitle,
                  { color: colors.tint, fontFamily: Fonts.titleSemiBold },
                ]}
              >
                💡 CONSEILS
              </Text>
              {exercice.conseils.map((conseil, index) => (
                <View key={index} style={styles.conseilRow}>
                  <Text style={[styles.bullet, { color: colors.tint }]}>•</Text>
                  <Text
                    style={[
                      styles.conseilText,
                      { color: colors.textSecondary, fontFamily: Fonts.body },
                    ]}
                  >
                    {conseil}
                  </Text>
                </View>
              ))}
            </View>
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.lg,
  },
  modalContent: {
    width: "100%",
    maxHeight: "80%",
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    ...Shadows.large,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.lg,
    paddingBottom: Spacing.md,
    borderBottomWidth: 2,
    borderBottomColor: "rgba(212, 255, 0, 0.2)",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    flex: 1,
    letterSpacing: 0.5,
  },
  closeButton: {
    padding: Spacing.sm,
  },
  closeText: {
    fontSize: 28,
    fontWeight: "bold",
  },
  section: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: Spacing.sm,
    letterSpacing: 1,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
  },
  musclesList: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  muscleTag: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
    borderWidth: 1.5,
  },
  muscleText: {
    fontSize: 13,
  },
  conseilRow: {
    flexDirection: "row",
    marginBottom: Spacing.sm,
    paddingLeft: Spacing.sm,
  },
  bullet: {
    fontSize: 20,
    marginRight: Spacing.sm,
    lineHeight: 22,
  },
  conseilText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 22,
  },
});
