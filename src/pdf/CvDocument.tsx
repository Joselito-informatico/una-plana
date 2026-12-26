import { Document, Image, Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import type { Cv } from '../domain/cv';
import { DESIGNS, PAPER, SIZE } from '../sheet/designs';
import { toSheet } from '../sheet/toSheet';

const s = StyleSheet.create({
  bold: { fontWeight: 600 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  date: { fontSize: 9.5, color: '#4A4F63', marginLeft: 12 },
  bullet: { flexDirection: 'row' },
  dot: { width: 10 },
  grow: { flex: 1 },
});

export function CvDocument({ cv }: { cv: Cv }) {
  const sheet = toSheet(cv);
  const design = DESIGNS[cv.style.design];
  const accent = cv.style.accent;
  const titleColor = design.colorTitles ? accent : '#1D2033';
  const align = design.centered ? 'center' : 'left';

  return (
    <Document title={`Currículum de ${sheet.name}`} author={sheet.name} language="es-CL">
      <Page
        size={PAPER[cv.style.paper].pdf}
        style={{ fontFamily: design.font, fontSize: SIZE.body, lineHeight: SIZE.line, color: '#1D2033', paddingTop: SIZE.margin, paddingBottom: SIZE.margin }}
      >
        <View
          style={{
            flexDirection: design.centered ? 'column-reverse' : 'row',
            alignItems: design.centered ? 'center' : 'flex-start',
            gap: design.centered ? 8 : 16,
            paddingHorizontal: SIZE.margin,
            // La franja llega hasta el borde superior de la primera hoja.
            marginTop: design.band ? -SIZE.margin : 0,
            paddingTop: design.band ? 34 : 0,
            paddingBottom: design.band ? 22 : 0,
            backgroundColor: design.band ? accent : undefined,
            color: design.band ? '#FFFFFF' : undefined,
          }}
        >
          <View style={design.centered ? { width: '100%' } : s.grow}>
            <Text style={{ fontSize: SIZE.name, fontWeight: 600, lineHeight: 1.15, textAlign: align, color: design.band ? '#FFFFFF' : titleColor }}>
              {sheet.name}
            </Text>
            {sheet.headline ? <Text style={{ fontSize: SIZE.headline, marginTop: 2, textAlign: align }}>{sheet.headline}</Text> : null}
            {sheet.contact.length ? (
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: design.centered ? 'center' : 'flex-start', marginTop: 5 }}>
                {sheet.contact.map((item, i) => (
                  <Text key={i} style={{ fontSize: SIZE.contact, marginRight: design.centered ? 6 : 12, marginLeft: design.centered ? 6 : 0 }}>{item}</Text>
                ))}
              </View>
            ) : null}
          </View>
          {sheet.photo ? <Image src={sheet.photo} style={{ width: SIZE.photo, height: SIZE.photo, borderRadius: 6 }} /> : null}
        </View>

        <View style={{ paddingHorizontal: SIZE.margin }}>
          {sheet.sections.map((section) => (
            <View key={section.id} style={{ marginTop: SIZE.sectionGap }}>
              {/* minPresenceAhead evita que el título quede solo al final de la hoja. */}
              <Text
                minPresenceAhead={60}
                style={{ fontSize: SIZE.section, fontWeight: 600, lineHeight: 1.3, color: titleColor, borderBottomWidth: 0.75, borderBottomColor: titleColor, paddingBottom: 2, marginBottom: 5 }}
              >
                {section.title}
              </Text>
              {section.text ? <Text>{section.text}</Text> : null}
              {section.entries?.map((entry, i) => (
                <View key={entry.id} wrap={entry.lines.length > 12} style={{ marginTop: i ? SIZE.entryGap : 0 }}>
                  <View style={s.row}>
                    <Text style={[s.bold, s.grow, { fontSize: 10.5 }]}>{entry.title || entry.subtitle}</Text>
                    {entry.date ? <Text style={s.date}>{entry.date}</Text> : null}
                  </View>
                  {entry.title && entry.subtitle ? <Text>{entry.subtitle}</Text> : null}
                  {entry.lines.length ? (
                    <View style={{ marginTop: 2 }}>
                      {entry.lines.map((line, n) => (
                        <View key={n} style={s.bullet}>
                          <Text style={s.dot}>•</Text>
                          <Text style={s.grow}>{line}</Text>
                        </View>
                      ))}
                    </View>
                  ) : null}
                </View>
              ))}
            </View>
          ))}
        </View>
      </Page>
    </Document>
  );
}
