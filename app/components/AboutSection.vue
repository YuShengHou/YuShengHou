<script setup lang="ts">
import { skills } from '~/data/site'

const stories = [
  {
    title: '现在：在商场做信息化',
    body: '现在主要做数据运营。会员、储值卡、优惠券的配置和发放，充值、消费、核销数据的核对，还有异常账务的核查，都是日常。营销活动从规则配置到现场执行，也会跟着跑一遍。',
  },
  {
    title: '开发：写接口，也做数据集成',
    body: '计算机专业出身，做过 Web 开发和系统运维。用 Node.js（Midway / Egg）、Vue 和 MySQL 写过接口，做过组织架构同步、大文件分片上传这类活，也做过查询优化和并发调优。',
  },
  {
    title: '运维：让系统少出问题',
    body: '负责 POS 收银、ERP、会员小程序、停车场这几套系统的日常巡检和故障排查，遇到交易异常、权限、数据对不上的问题，就一条条查清楚。日志收集、异常告警和故障文档，也是我一点点搭起来的。',
  },
  {
    title: '习惯：把坑记下来',
    body: '跟商户、软件厂商、实施团队对接需求，跟进 bug 修复和功能优化，直到改完上线。遇到过的坑尽量记成故障文档或者运维 SOP，下次处理起来能快一点。',
  },
]

const active = ref(0)
</script>

<template>
  <section id="about" class="section">
    <div class="container">
      <SectionHeading
        index="01"
        eyebrow="Story"
        title="关于我"
        description="以前做过什么，现在又在忙什么。"
      />

      <div class="story" data-reveal>
        <div class="story-tabs" role="tablist" aria-label="我的经历">
          <button
            v-for="(story, i) in stories"
            :key="story.title"
            type="button"
            class="story-tab"
            role="tab"
            :aria-selected="active === i"
            :tabindex="active === i ? 0 : -1"
            @click="active = i"
          >
            {{ String(i + 1).padStart(2, '0') }}
          </button>
        </div>

        <div class="story-stage">
          <Transition name="tab" mode="out-in">
            <div :key="active" class="story-panel" role="tabpanel">
              <span class="story-idx" aria-hidden="true">{{ String(active + 1).padStart(2, '0') }}</span>
              <div>
                <h3>{{ stories[active]?.title }}</h3>
                <p>{{ stories[active]?.body }}</p>
              </div>
            </div>
          </Transition>
        </div>
      </div>

      <div class="skills" data-reveal style="--reveal-delay: 120ms">
        <div v-for="group in skills" :key="group.label" class="skill-row">
          <span class="skill-label">{{ group.label }}</span>
          <p class="skill-items">{{ group.items.join(' · ') }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.story {
  display: grid;
  grid-template-columns: 72px minmax(0, 1fr);
  gap: 28px;
  align-items: start;
}

.story-tabs {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-top: 4px;
}

.story-tab {
  width: 44px;
  padding: 0.4rem 0;
  border-radius: 999px;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  letter-spacing: 0.06em;
  color: var(--text-faint);
  text-align: center;
  transition:
    color 0.25s,
    background-color 0.25s;
}

.story-tab:hover {
  color: var(--text);
}

.story-tab[aria-selected='true'] {
  color: #0b0d0f;
  background: var(--accent);
  font-weight: 600;
}

.story-stage {
  min-height: 190px;
  padding: 8px 0 0;
}

.story-panel {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 28px;
  align-items: start;
}

.story-idx {
  font-family: var(--font-display);
  font-size: clamp(3rem, 6vw, 4.4rem);
  font-weight: 700;
  line-height: 0.95;
  letter-spacing: -0.03em;
  color: transparent;
  -webkit-text-stroke: 1px rgba(233, 180, 76, 0.55);
}

.story-panel h3 {
  margin-bottom: 12px;
  font-size: 1.3rem;
}

.story-panel p {
  max-width: 60ch;
  color: var(--text-muted);
  font-size: 1rem;
  line-height: 1.85;
}

.skills {
  display: grid;
  gap: 0;
  margin-top: 44px;
  border-top: 1px solid var(--border);
}

.skill-row {
  display: grid;
  grid-template-columns: 130px minmax(0, 1fr);
  gap: 20px;
  padding: 14px 0;
  border-bottom: 1px solid var(--border);
  align-items: baseline;
}

.skill-label {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  letter-spacing: 0.1em;
  color: var(--accent);
}

.skill-items {
  color: var(--text-muted);
  font-size: 0.92rem;
}

@media (max-width: 720px) {
  .story {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .story-tabs {
    flex-direction: row;
  }

  .story-panel {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .story-stage {
    min-height: 260px;
  }

  .skill-row {
    grid-template-columns: 1fr;
    gap: 4px;
  }
}
</style>
