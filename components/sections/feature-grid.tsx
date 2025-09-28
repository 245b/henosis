import { motion } from "framer-motion";
import { Container } from "@/components/container";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FEATURE_BULLETS } from "@/lib/constants";
import { Icons } from "@/components/icons";

const iconMap = [Icons.workflow, Icons.terminal, Icons.check, Icons.database];

export function FeatureGrid() {
  return (
    <section>
      <Container className="grid gap-8 py-16 md:grid-cols-2">
        {FEATURE_BULLETS.map((feature, index) => {
          const Icon = iconMap[index % iconMap.length];
          return (
            <motion.div
              key={feature}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card>
                <CardHeader>
                  <div className="bg-ember/15 flex size-12 items-center justify-center rounded-full text-amber">
                    <Icon className="size-6" />
                  </div>
                  <CardTitle>{feature.split(" ")[0]}</CardTitle>
                </CardHeader>
                <CardDescription>{feature}</CardDescription>
              </Card>
            </motion.div>
          );
        })}
      </Container>
    </section>
  );
}
