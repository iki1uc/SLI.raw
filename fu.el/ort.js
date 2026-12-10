HOME = 40
neun = ["SCSI", "RAID", "CPU", "ROM", "RAM", "GPU", "CACHE", "INDEX", "CTRL_LER"]

def fuellen(self, name, menge):
    mass = min(menge, HOME)  # HOME = 40
    self.cache[name] = mass  # alle 9 → cache
    if name in self.hardware:
        self.hardware[name]["gefuellt"] = mass  # nur 6 → hardware
    # + indexieren → alle 9 → index
