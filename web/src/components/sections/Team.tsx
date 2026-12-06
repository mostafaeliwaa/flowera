'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Container, Section, Card } from '@/components/ui';
import { TEAM_MEMBERS } from '@/constants/content';
import { useTranslation } from '@/hooks/useTranslation';
import type { TeamMember } from '@/types';

const TeamMemberCard: React.FC<{ member: TeamMember; index: number }> = ({
  member,
  index,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      <Card hover>
        <div className="text-center">
          {/* Avatar */}
          {member.avatar ? (
            <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden ring-4 ring-primary/10 relative">
              <Image
                src={member.avatar}
                alt={member.name}
                fill
                className="object-cover"
              />
            </div>
          ) : (
            <div className="w-24 h-24 mx-auto mb-4 bg-gradient-primary rounded-full flex items-center justify-center ring-4 ring-primary/10">
              <span className="text-4xl text-white font-heading font-bold">
                {member.name.charAt(0)}
              </span>
            </div>
          )}
          <h3 className="font-heading text-lg font-semibold text-text-primary mb-2">
            {member.name}
          </h3>
          <p className="font-body text-sm text-text-secondary">{member.role}</p>
        </div>
      </Card>
    </motion.div>
  );
};

export const Team: React.FC = () => {
  const { t } = useTranslation();

  return (
    <Section id="team" background="white">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-text-primary mb-4">
            {t('landing.team.title')}
          </h2>
          <p className="font-body text-xl text-text-secondary">
            {t('landing.team.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {TEAM_MEMBERS.map((member, index) => (
            <TeamMemberCard key={member.id} member={member} index={index} />
          ))}
        </div>
      </Container>
    </Section>
  );
};

