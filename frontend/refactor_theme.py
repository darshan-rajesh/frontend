import os, glob

replacements = {
    "'#05080f'": "'var(--bg-color)'",
    '"#05080f"': "'var(--bg-color)'",
    "'#f8fafc'": "'var(--text-main)'",
    '"#f8fafc"': "'var(--text-main)'",
    "'#e0e7ff'": "'var(--text-main)'",
    "'rgba(255,255,255,0.5)'": "'var(--text-muted)'",
    "'rgba(255,255,255,0.4)'": "'var(--text-muted-heavy)'",
    "'rgba(255,255,255,0.3)'": "'var(--text-muted-heavy)'",
    "'rgba(255,255,255,0.08)'": "'var(--glass-border)'",
    "'rgba(255,255,255,0.06)'": "'var(--glass-border)'",
    "'rgba(255,255,255,0.05)'": "'var(--glass-hover)'",
    "'rgba(255,255,255,0.1)'": "'var(--glass-hover-strong)'",
    "'rgba(255,255,255,0.02)'": "'var(--glass-panel)'",
    "'rgba(255,255,255,0.03)'": "'var(--glass-bg)'",
    "'rgba(255,255,255,0.01)'": "'var(--glass-subtle)'",
    "'rgba(0,0,0,0.3)'": "'var(--card-bg)'",
    "'rgba(15,18,28,0.6)'": "'var(--sidebar-bg)'",
    "'rgba(15,18,28,0.9)'": "'var(--sidebar-bg)'",
    "'rgba(255,255,255,0.04)'": "'var(--table-border)'",
    "'#6366f1'": "'var(--primary-color)'",
    "'#818cf8'": "'var(--primary-light)'",
    "'rgba(99,102,241,0.2)'": "'var(--primary-glow)'",
    "'rgba(99,102,241,0.1)'": "'var(--primary-glow-light)'",
    "'rgba(99,102,241,0.15)'": "'var(--primary-glow-light)'",
    "'#a5b4fc'": "'var(--primary-lighter)'",
    "'#8b5cf6'": "'var(--secondary-color)'",
    "'#c084fc'": "'var(--secondary-light)'",
    "'rgba(168,85,247,0.15)'": "'var(--secondary-glow)'",
    "'#06b6d4'": "'var(--accent-color)'",
    "'rgba(6,182,212,0.1)'": "'var(--accent-glow)'",
    "'rgba(6,182,212,0.15)'": "'var(--accent-glow)'",
    "'#22d3ee'": "'var(--accent-light)'",
    "'#34d399'": "'var(--success-color)'",
    "'rgba(52,211,153,0.1)'": "'var(--success-glow)'",
    "'rgba(52,211,153,0.15)'": "'var(--success-glow)'",
    "'#f87171'": "'var(--danger-color)'",
    "'rgba(239,68,68,0.1)'": "'var(--danger-glow)'",
    "'rgba(239,68,68,0.15)'": "'var(--danger-glow)'",
    "'white'": "'var(--text-main)'",
    '"white"': "'var(--text-main)'",
    "'#fff'": "'var(--text-main)'",
    '"#fff"': "'var(--text-main)'",
}

for filepath in glob.glob("e:/1/frontend/src/**/*.jsx", recursive=True):
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()
        
    for k, v in replacements.items():
        content = content.replace(k, v)
        
    with open(filepath, "w", encoding="utf-8") as f:
        f.write(content)
print("Finished rewriting colors to CSS variables.")
